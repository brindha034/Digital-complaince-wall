const fs = require('fs');
const path = require('path');

// Create client .env file
const clientEnvContent = `VITE_API_BASE_URL=https://backend-on7u.onrender.com/api
`;

// Create server .env file
const serverEnvContent = `# MySQL Database Connection
DB_HOST=localhost
DB_PORT=3306
DB_NAME=complaince_wall
DB_USER=root
DB_PASSWORD=Hari@2006

# JWT Secret for authentication
JWT_SECRET=digital-complaint-wall-super-secret-jwt-key-2024

# Server Configuration
PORT=5000
NODE_ENV=development

# Email Configuration (SMTP) - Using Ethereal for development
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=ethereal.user@ethereal.email
SMTP_PASS=ethereal.pass
EMAIL_FROM=no-reply@digitalcomplaintwall.com
`;

try {
  // Create client .env
  fs.writeFileSync(path.join(__dirname, 'client', '.env'), clientEnvContent);
  console.log('✅ Created client/.env file');
  
  // Create server .env
  fs.writeFileSync(path.join(__dirname, 'server', '.env'), serverEnvContent);
  console.log('✅ Created server/.env file');
  
  console.log('\n📝 Environment files created successfully!');
  console.log('⚠️  Please update the server/.env file with your actual MySQL database credentials.');
  console.log('📊 Make sure MySQL is running and the database exists (or it will be created automatically).');
  console.log('🔧 You can now run:');
  console.log('   - Server: cd server && npm run dev');
  console.log('   - Client: cd client && npm run dev');
} catch (error) {
  console.error('❌ Error creating environment files:', error.message);
}
