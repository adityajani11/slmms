const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.post('/login', authController.login);

// First-time super admin registration (only works if no admin exists)
router.post('/register-admin', authController.registerAdmin);

// Admin-only register new users
router.post('/register', protect, authorize('admin'), authController.register);

module.exports = router;
