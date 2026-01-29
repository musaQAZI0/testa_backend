const express = require('express');
const router = express.Router();
const {
  getAllVacancies,
  getVacancy,
  createVacancy,
  updateVacancy,
  deleteVacancy,
  toggleVacancyStatus
} = require('../controllers/vacancyController');
const { protect } = require('../middleware/auth');
const { isAdmin } = require('../middleware/adminAuth');

// Public routes
router.get('/', getAllVacancies);
router.get('/:id', getVacancy);

// Admin routes (protected)
router.post('/', protect, isAdmin, createVacancy);
router.put('/:id', protect, isAdmin, updateVacancy);
router.delete('/:id', protect, isAdmin, deleteVacancy);
router.patch('/:id/toggle', protect, isAdmin, toggleVacancyStatus);

module.exports = router;
