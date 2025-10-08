const express = require("express");
const router = express.Router();
const Marks = require("../models/Marks");
const Student = require("../models/Student");
const mongoose = require("mongoose");

// Add Marks
router.post("/", async (req, res) => {
  try {
    const { studentIdOrRollNo, subject, marks, semester } = req.body;

    if (!studentIdOrRollNo || !subject || marks === undefined || !semester) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const query = mongoose.Types.ObjectId.isValid(studentIdOrRollNo)
      ? { _id: studentIdOrRollNo }
      : { rollNo: studentIdOrRollNo };

    const student = await Student.findOne(query);
    if (!student) return res.status(404).json({ error: "Student not found" });

    const newMarks = new Marks({
      studentId: student._id,
      subject,
      marks,
      semester,
    });

    await newMarks.save();
    res.json({ message: "Marks added successfully", newMarks });
  } catch (err) {
    console.error("Error in Add Marks:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get Marks by Student Roll No or ID
router.get("/:studentIdOrRollNo", async (req, res) => {
  try {
    const param = req.params.studentIdOrRollNo;

    const query = mongoose.Types.ObjectId.isValid(param)
      ? { _id: param }
      : { rollNo: param };

    const student = await Student.findOne(query);
    if (!student) return res.status(404).json({ error: "Student not found" });

    const marks = await Marks.find({ studentId: student._id }).sort({
      semester: 1,
    });
    res.json(marks);
  } catch (err) {
    console.error("Error in Get Marks:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:rollNo", async (req, res) => {
  try {
    const data = await Marks.find({ rollNo: req.params.rollNo });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch marks" });
  }
});

module.exports = router;
