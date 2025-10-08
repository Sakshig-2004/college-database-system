const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  year: String,
  semesters: [String],
});

const branchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  classes: [classSchema],
});

module.exports = mongoose.model("Branch", branchSchema);
