const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');
const { jobValidation, validate } = require('../middleware/validator');

// Public routes
router.get('/', getJobs);
router.get('/:id', getJob);

// Protected routes
router.post('/', protect, authorize('admin', 'editor'), jobValidation, validate, createJob);
router.put('/:id', protect, authorize('admin', 'editor'), jobValidation, validate, updateJob);
router.delete('/:id', protect, authorize('admin'), deleteJob);

module.exports = router;
