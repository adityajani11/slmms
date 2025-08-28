const mongoose = require('mongoose');
const standardSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g., "Class 9"
  description: String,
}, { timestamps: true });

module.exports = mongoose.model('Standard', standardSchema);
