const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect, authorize } = require("../middleware/auth");

// ==============================
// Admin Authentication Routes
// ==============================

// First-time Admin registration (works only if no Admin exists)
router.post("/register-admin", authController.registerAdmin);

// Admin login
// ToDo: /admin/login => /login
router.post("/admin/login", authController.loginAdmin);

module.exports = router;
