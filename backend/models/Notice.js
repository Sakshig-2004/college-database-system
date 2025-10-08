const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  target: { type: String, enum: ['all', 'student', 'faculty'], default: 'all' }, // clear targeting
  department: { type: String }, // optional for filtering by department
  date: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notice', noticeSchema);
