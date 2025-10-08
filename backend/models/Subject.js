const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, unique: true, required: true },
  department: { type: String, required: true },  // Department Name (ex: Computer, Mechanical)
  className: { type: String, required: true },   // Class Name (ex: TYBTech, FYBSc)
  semester: { type: String, required: true },
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' }, 
});

module.exports = mongoose.model('Subject', subjectSchema);
