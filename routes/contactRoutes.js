const express = require('express');
const router = express.Router();
const { submitContact } = require('../controllers/contactController');
const { contactValidation, validate } = require('../middleware/validator');

// Single public endpoint for contact form submissions
router.post('/', contactValidation, validate, submitContact);

module.exports = router;
