const express = require('express');
const multer = require('multer');
const { uploadInvoices, getInvoices, calculateFreight } = require('../controllers/invoiceController');
const settings = require('../config/settings');

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['xlsx', 'csv'];
  const ext = file.originalname.split('.').pop().toLowerCase();
  
  if (allowedTypes.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only .xlsx and .csv files are allowed.'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  }
});

// Upload route
router.post('/upload', upload.single('file'), uploadInvoices);

// Get invoices route
router.get('/', getInvoices);

// Calculate freight route
router.post('/calculate-freight', calculateFreight);

// Multer error handling
router.use((req, res, next) => {
  if (req.multerError && req.multerError.message) {
    return res.status(400).json({ error: req.multerError.message });
  }
  next();
});

module.exports = router;