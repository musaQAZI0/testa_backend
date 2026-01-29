const express = require('express');
const router = express.Router();
const {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} = require('../controllers/testimonialController');
const { protect, authorize } = require('../middleware/auth');
const { testimonialValidation, validate } = require('../middleware/validator');

// Public routes
router.get('/', getTestimonials);
router.get('/:id', getTestimonial);

// Protected routes
router.post('/', protect, authorize('admin', 'editor'), testimonialValidation, validate, createTestimonial);
router.put('/:id', protect, authorize('admin', 'editor'), updateTestimonial);
router.delete('/:id', protect, authorize('admin'), deleteTestimonial);

module.exports = router;
