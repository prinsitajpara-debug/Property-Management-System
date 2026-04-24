// routes/propertyRoutes.js

const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
  getProperties,
  updateProperty,
  deleteProperty,
  addImages
} = require('../controllers/propDisplayController');

// Multer configuration for handling file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Routes
router.get('/:userEmail', getProperties);
router.put('/:id', updateProperty);
router.delete('/:id', deleteProperty);
router.put('/:id/images', upload.array('images', 10), addImages);

module.exports = router;
