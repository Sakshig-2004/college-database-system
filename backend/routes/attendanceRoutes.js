const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");
const mongoose = require("mongoose");

// Add Attendance
router.post("/", async (req, res) => {
  try {
    const { studentIdOrRollNo, date, status } = req.body;

    let query = mongoose.Types.ObjectId.isValid(studentIdOrRollNo)
      ? { _id: studentIdOrRollNo }
      : { rollNo: studentIdOrRollNo };

    const student = await Student.findOne(query);

    if (!student) return res.status(404).json({ error: "Student not found" });

    const attendance = new Attendance({
      studentId: student._id,
      date,
      status,
    });

    await attendance.save();
    res.json({ message: "Attendance recorded", attendance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get Attendance by Student Roll No or ID
router.get("/:studentIdOrRollNo", async (req, res) => {
  try {
    const param = req.params.studentIdOrRollNo;

    let query = mongoose.Types.ObjectId.isValid(param)
      ? { _id: param }
      : { rollNo: param };

    const student = await Student.findOne(query);

    if (!student) return res.status(404).json({ error: "Student not found" });

    const records = await Attendance.find({ studentId: student._id });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get Attendance by Roll Number or User ID
router.get("/:rollNo", async (req, res) => {
  try {
    const data = await Attendance.find({ rollNo: req.params.rollNo });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
});

module.exports = router;
