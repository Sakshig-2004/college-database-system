const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});


router.get("/search/:rollNo", async (req, res) => {
  const student = await Student.findOne({ rollNo: req.params.rollNo });
  res.json(student);
});

router.post("/", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json({ message: "Student Added", student: newStudent });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.put("/:rollNo", async (req, res) => {
  const updated = await Student.findOneAndUpdate(
    { rollNo: req.params.rollNo },
    req.body,
    { new: true }
  );
  res.json({ message: "Student Updated", student: updated });
});

router.delete("/:rollNo", async (req, res) => {
  await Student.findOneAndDelete({ rollNo: req.params.rollNo });
  res.json({ message: "Student Deleted" });
});

module.exports = router;
