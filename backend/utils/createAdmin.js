const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const email = "admin@college.com";
  const password = "admin123";

  const existingAdmin = await User.findOne({ email });
  if (existingAdmin) {
    console.log("Admin already exists");
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new User({
      name: "Admin",
      email,
      password: hashedPassword,
      role: "admin",
    });
    await admin.save();
    console.log("✅ Admin created successfully");
  }

  mongoose.disconnect();
};

createAdmin();
