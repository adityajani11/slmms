const express = require('express');
const router = express.Router();
const { uploadFile } = require('../controllers/fileController');
const { verifyToken } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

// file upload - supports images/pdf
router.post('/upload', verifyToken, upload.single('file'), uploadFile);

module.exports = router;
