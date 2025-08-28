const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  fullName: { type: String },
  email: { type: String, unique: true, required: true },
  contactNumber: { type: String },
  superAdmin: { type: Boolean, default: false }, 
  disabled: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Admin', adminSchema);
