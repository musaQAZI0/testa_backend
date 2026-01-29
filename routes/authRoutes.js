const express = require('express');
const router = express.Router();
const {
  register,
  registerCandidate,
  login,
  getMe,
  updateDetails,
  updatePassword,
  getUsers,
  deleteUser
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');
const { registerValidation, loginValidation, validate } = require('../middleware/validator');

// Public routes
router.post('/login', loginValidation, validate, login);
router.post('/register-candidate', registerCandidate);

// Protected routes
router.get('/me', protect, getMe);
router.put('/updatedetails', protect, updateDetails);
router.put('/updatepassword', protect, updatePassword);

// Admin only routes
router.post('/register', protect, authorize('admin'), registerValidation, validate, register);
router.get('/users', protect, authorize('admin'), getUsers);
router.delete('/users/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
