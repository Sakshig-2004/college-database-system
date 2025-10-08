const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { loginUser, deleteUser } = require("../controllers/UserController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

router.post("/login", loginUser);
router.delete("/:id", protect, deleteUser);

router.get("/faculty", protect, isAdmin, async (req, res) => {
  const faculty = await User.find({ role: "faculty" }).select("-password");
  res.json(faculty);
});

router.get("/students", protect, isAdmin, async (req, res) => {
  const students = await User.find({ role: "student" }).select("-password");
  res.json(students);
});

router.post("/create", protect, isAdmin, async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "Please fill all fields" });
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ error: "User already exists" });
  }

  const user = await User.create({ name, email, password, role });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(400).json({ error: "Invalid user data" });
  }
});

module.exports = router;
