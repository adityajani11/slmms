const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signToken = (id, role, superAdmin) => 
  jwt.sign({ id, role, superAdmin }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });

// ==============================
// Register First Admin (Super Admin)
// ==============================
exports.registerAdmin = async (req, res) => {
  try {
    // If any admin exists → permanently block this route
    const adminExists = await User.exists({ role: 'admin' });
    if (adminExists) {
      return res.status(403).json({ message: 'Admin already registered. Access denied.' });
    }

    const { username, password, fullName, email, contactNumber } = req.body;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Create first admin with superAdmin flag
    const admin = await User.create({
      username,
      password: hashed,
      fullName,
      email,
      contactNumber,
      role: 'admin',
      superAdmin: true   // ✅ first admin is superAdmin
    });

    const token = signToken(admin._id, admin.role, admin.superAdmin);

    res.status(201).json({
      message: 'Super Admin registered successfully',
      token,
      user: { 
        id: admin._id, 
        username: admin.username, 
        role: admin.role,
        superAdmin: admin.superAdmin 
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ==============================
// Register User (Admin only)
// ==============================
exports.register = async (req, res) => {
  try {
    const { username, password, fullName, role } = req.body;

    let user = await User.findOne({ username });
    if (user) return res.status(400).json({ message: 'Username exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    user = await User.create({ username, password: hashed, fullName, role });

    const token = signToken(user._id, user.role, user.superAdmin);

    res.json({ 
      token, 
      user: { 
        id: user._id, 
        username: user.username, 
        role: user.role,
        superAdmin: user.superAdmin 
      } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ==============================
// Login
// ==============================
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    if (user.disabled) return res.status(403).json({ message: 'Account disabled' });

    const token = signToken(user._id, user.role, user.superAdmin);

    res.json({ 
      token, 
      user: { 
        id: user._id, 
        username: user.username, 
        role: user.role,
        superAdmin: user.superAdmin 
      } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
