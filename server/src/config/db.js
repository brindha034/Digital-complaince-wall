const { Sequelize } = require('sequelize');
const path = require('path');

// Load environment variables explicitly (ensure it's loaded)
const dotenv = require('dotenv');
const envPath = path.join(__dirname, '..', '.env');
const result = dotenv.config({ path: envPath, override: true });

// Debug: Log what was loaded
if (result.error) {
  console.error('Error loading .env file:', result.error);
} else {
  console.log('Loaded .env file from:', envPath);
  console.log('Parsed .env result:', result.parsed ? 'SUCCESS' : 'FAILED');
  if (result.parsed) {
    console.log('DB_PASSWORD in parsed result:', result.parsed.DB_PASSWORD ? `SET (length: ${result.parsed.DB_PASSWORD.length})` : 'NOT SET');
  }
  console.log('DB_PASSWORD in process.env:', process.env.DB_PASSWORD ? `SET (length: ${process.env.DB_PASSWORD.length}, value: ${process.env.DB_PASSWORD.substring(0, 2)}...)` : 'NOT SET');
}

// Get database configuration from environment variables
function getDbConfig() {
  return {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME || 'complaint_wall',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  };
}

// Create Sequelize instance immediately (needed for model definitions)
const config = getDbConfig();
const sequelize = new Sequelize(config.database, config.user, config.password, {
  host: config.host,
  port: config.port,
  dialect: 'mysql',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

async function connectToDatabase() {
  try {
    // Get fresh config from environment for logging
    const config = getDbConfig();
    
    // Debug: Log connection details (without password)
    console.log('Attempting to connect to MySQL:', {
      host: config.host,
      port: config.port,
      database: config.database,
      user: config.user,
      hasPassword: !!config.password,
      passwordLength: config.password ? config.password.length : 0,
      envPassword: process.env.DB_PASSWORD ? 'SET' : 'NOT SET'
    });
    
    // First, try to connect without a database to create it if it doesn't exist
    const adminSequelize = new Sequelize('', config.user, config.password, {
      host: config.host,
      port: config.port,
      dialect: 'mysql',
      logging: false
    });
    
    try {
      await adminSequelize.authenticate();
      // Create database if it doesn't exist
      await adminSequelize.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\`;`);
      console.log(`Database '${config.database}' is ready`);
      await adminSequelize.close();
    } catch (adminError) {
      console.warn('Could not create database (it may already exist):', adminError.message);
      await adminSequelize.close();
    }
    
    // Now connect to the actual database
    await sequelize.authenticate();
    console.log('Connected to MySQL database successfully:', `${config.user}@${config.host}:${config.port}/${config.database}`);
    
    // Sync database (create tables if they don't exist)
    // In production, you should use migrations instead
    await sequelize.sync({ alter: false }); // Set to true if you want to auto-alter tables
    console.log('Database synchronized');
  } catch (error) {
    console.error('MySQL connection error:', { message: error.message, stack: error.stack });
    process.exit(1);
  }
}

module.exports = { sequelize, connectToDatabase };
