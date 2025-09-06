const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    fullName: { type: String },
    email: { type: String, unique: true, required: true },
    contactNumber: { type: String },
    disabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Prevent multiple Admin accounts
adminSchema.pre("save", async function (next) {
  if (this.isNew) {
    const existingAdmin = await mongoose.model("Admin").countDocuments();
    if (existingAdmin > 0) {
      throw new Error("Only one admin account is allowed.");
    }
  }
  next();
});

module.exports = mongoose.model("Admin", adminSchema);
