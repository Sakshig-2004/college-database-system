const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");

// Get All Faculty
router.get("/", async (req, res) => {
  try {
    const faculties = await Faculty.find();
    res.json(faculties);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch faculty" });
  }
});

// Get Faculty by Email
router.get("/:email", async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ email: req.params.email });
    if (!faculty) return res.status(404).json({ error: "Faculty not found" });
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch faculty" });
  }
});

// Add Faculty
router.post("/", async (req, res) => {
  try {
    const newFaculty = new Faculty(req.body);
    await newFaculty.save();
    res.json({ message: "Faculty Added", faculty: newFaculty });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update Faculty
router.put("/:email", async (req, res) => {
  try {
    const updatedFaculty = await Faculty.findOneAndUpdate(
      { email: req.params.email },
      req.body,
      { new: true }
    );
    if (!updatedFaculty)
      return res.status(404).json({ error: "Faculty not found" });
    res.json({ message: "Faculty Updated", faculty: updatedFaculty });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Faculty
router.delete("/:email", async (req, res) => {
  try {
    const deleted = await Faculty.findOneAndDelete({ email: req.params.email });
    if (!deleted) return res.status(404).json({ error: "Faculty not found" });
    res.json({ message: "Faculty Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete faculty" });
  }
});

module.exports = router;
