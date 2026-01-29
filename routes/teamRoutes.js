const express = require('express');
const router = express.Router();
const {
  getTeamMembers,
  getTeamMember,
  getTeamMemberBySlug,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} = require('../controllers/teamController');
const { protect, authorize } = require('../middleware/auth');
const { teamValidation, validate } = require('../middleware/validator');

// Public routes
router.get('/', getTeamMembers);
router.get('/slug/:slug', getTeamMemberBySlug);
router.get('/:id', getTeamMember);

// Protected routes
router.post('/', protect, authorize('admin', 'editor'), teamValidation, validate, createTeamMember);
router.put('/:id', protect, authorize('admin', 'editor'), updateTeamMember);
router.delete('/:id', protect, authorize('admin'), deleteTeamMember);

module.exports = router;
