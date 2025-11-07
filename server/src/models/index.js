const User = require('./User');
const Complaint = require('./Complaint');

// Define associations after both models are loaded
Complaint.belongsTo(User, { foreignKey: 'studentId', as: 'student' });
User.hasMany(Complaint, { foreignKey: 'studentId', as: 'complaints' });

module.exports = {
  User,
  Complaint
};



