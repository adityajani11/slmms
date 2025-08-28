const File = require('../models/File');
const path = require('path');

const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const file = await File.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`,
      uploadedBy: req.user ? req.user.id : null
    });
    res.status(201).json(file);
  } catch (err) { next(err); }
};

module.exports = { uploadFile };
