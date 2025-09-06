const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const signToken = (id, role = "admin") =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES,
  });

// ==============================
// Register Single Admin
// ==============================
exports.registerAdmin = async (req, res) => {
  try {
    const adminExists = await Admin.exists({});
    if (adminExists) {
      return res
        .status(403)
        .json({ message: "Admin account already exists. Access denied." });
    }

    const { username, password, fullName, email, contactNumber } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const admin = await Admin.create({
      username,
      password: hashed,
      fullName,
      email,
      contactNumber,
    });

    const token = signToken(admin._id);

    res.status(201).json({
      message: "Admin registered successfully",
      token,
      user: {
        id: admin._id,
        username: admin.username,
        role: "admin",
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || "Server error" });
  }
};

// ==============================
// Login Admin
// ==============================
exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (admin.disabled) {
      return res
        .status(403)
        .json({ message: "Your account has been disabled. Contact support." });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = signToken(admin._id);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: admin._id,
        username: admin.username,
        role: "admin",
      },
    });
  } catch (err) {
    console.error("Login Error:", err.message);
    return res
      .status(500)
      .json({ message: "Server error, please try again later" });
  }
};
