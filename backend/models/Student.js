const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: { type: String, unique: true },
  department: String,
  semester: String,
  email: String
});

module.exports = mongoose.model('Student', studentSchema);
