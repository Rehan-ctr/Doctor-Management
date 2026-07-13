const express = require('express');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const File = require('../models/File');
const { protect } = require('../middleware/auth');
const { uploadImage, uploadPDF } = require('../middleware/upload');

const router = express.Router();

// ──────────────────────────────────────────────
// POST /api/upload/image
// ──────────────────────────────────────────────
router.post('/image', protect, uploadImage.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file',
      });
    }

    // Compress image using Sharp
    const compressedFilename = `compressed-${req.file.filename}`;
    const compressedPath = path.join('uploads', compressedFilename);

    await sharp(req.file.path)
      .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toFile(compressedPath);

    // Delete original uncompressed file
    fs.unlinkSync(req.file.path);

    // Save file info to DB
    const file = await File.create({
      filename: compressedFilename,
      originalName: req.file.originalname,
      mimeType: 'image/jpeg',
      size: fs.statSync(compressedPath).size,
      path: compressedPath,
      uploadedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Image uploaded and compressed successfully',
      data: file,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ──────────────────────────────────────────────
// POST /api/upload/pdf
// ──────────────────────────────────────────────
router.post('/pdf', protect, uploadPDF.single('pdf'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a PDF file',
      });
    }

    // Save file info to DB
    const file = await File.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      uploadedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'PDF uploaded successfully',
      data: file,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ──────────────────────────────────────────────
// GET /api/upload/:id  (Preview / Download)
// ──────────────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    const filePath = path.resolve(file.path);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'File not found on server',
      });
    }

    // If query has ?download=true, force download
    if (req.query.download === 'true') {
      return res.download(filePath, file.originalName);
    }

    // Otherwise, preview in browser
    res.setHeader('Content-Type', file.mimeType);
    res.sendFile(filePath);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ──────────────────────────────────────────────
// DELETE /api/upload/:id
// ──────────────────────────────────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    // Check if user owns the file or is admin
    if (
      file.uploadedBy.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this file',
      });
    }

    // Delete from filesystem
    const filePath = path.resolve(file.path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from DB
    await File.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'File deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
