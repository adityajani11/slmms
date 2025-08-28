const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

router.post('/upload-pdf', protect, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded or invalid file type' });
  // return file path relative to server
  res.json({ path: `/uploads/${req.file.filename}`, filename: req.file.filename });
});

module.exports = router;
