const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  fullName: { type: String },
  email: { type: String, unique: true, sparse: true }, // optional but useful
  city: { type: String },
  schoolName: { type: String },
  standard: { type: String },
  contactNumber: { type: String },
  gender: { type: String },
  role: { type: String, enum: ['admin','staff','student'], default: 'student' },
  superAdmin: { type: Boolean, default: false },   // ✅ added field
  disabled: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
