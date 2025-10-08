const express = require("express");
const router = express.Router();
const Subject = require("../models/Subject");

router.get("/", async (req, res) => {
  try {
    const subjects = await Subject.find().populate("faculty", "name email");
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/department/:department/semester/:semester", async (req, res) => {
  try {
    const { department, semester } = req.params;
    const data = await Subject.find({ department, semester }).populate(
      "faculty",
      "name email"
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch subjects" });
  }
});

router.get("/class/:className/semester/:semester", async (req, res) => {
  try {
    const { className, semester } = req.params;
    const subjects = await Subject.find({ className, semester }).populate(
      "faculty",
      "name email"
    );
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, code, department, className, semester, faculty } = req.body;

    if (!name || !code || !department || !className || !semester) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newSubject = new Subject({
      name,
      code,
      department,
      className,
      semester,
      faculty,
    });
    await newSubject.save();

    res.json({ message: "Subject added successfully", subject: newSubject });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:code", async (req, res) => {
  try {
    const updated = await Subject.findOneAndUpdate(
      { code: req.params.code },
      req.body,
      { new: true }
    );
    res.json({ message: "Subject updated", subject: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:code", async (req, res) => {
  try {
    await Subject.findOneAndDelete({ code: req.params.code });
    res.json({ message: "Subject deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
