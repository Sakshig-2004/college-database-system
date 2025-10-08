
const express = require("express");
const router = express.Router();
const Branch = require("../models/Branch");

router.get("/", async (req, res) => {
  try {
    const branches = await Branch.find();
    res.json(branches);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});


router.post("/", async (req, res) => {
  try {
    const { name, code } = req.body;
    if (!name || !code)
      return res.status(400).json({ error: "Name and Code required" });

    const existing = await Branch.findOne({ code });
    if (existing)
      return res.status(400).json({ error: "Branch code already exists" });

    const branch = new Branch({ name, code });
    await branch.save();
    res.json({ message: "Branch Added", branch });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    await Branch.findByIdAndDelete(req.params.id);
    res.json({ message: "Branch Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.post("/:id/class", async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) return res.status(404).json({ error: "Branch not found" });

    branch.classes.push({ year: req.body.year, semesters: req.body.semesters });
    await branch.save();
    res.json({ message: "Class Added", branch });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id/class/:index", async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) return res.status(404).json({ error: "Branch not found" });

    const { year, semesters } = req.body;
    if (!year || !semesters)
      return res.status(400).json({ error: "Year and Semesters are required" });

    if (!branch.classes[req.params.index])
      return res.status(404).json({ error: "Class not found" });

    branch.classes[req.params.index].year = year;
    branch.classes[req.params.index].semesters = semesters;
    await branch.save();

    res.json({ message: "Class Updated Successfully", branch });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete("/:id/class/:index", async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) return res.status(404).json({ error: "Branch not found" });

    branch.classes.splice(req.params.index, 1);
    await branch.save();
    res.json({ message: "Class Deleted", branch });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
