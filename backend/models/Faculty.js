const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  branch: { type: String, required: true }, // ✅ Use branch, not department
});

module.exports = mongoose.model("Faculty", facultySchema);
