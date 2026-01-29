const mongoose = require('mongoose');

const vacancySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Job type is required'],
    enum: ['Full Time', 'Part Time', 'Casual', 'Fixed Term Contract', 'Permanent'],
    default: 'Full Time'
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Job description is required']
  },
  requirements: {
    type: String,
    default: ''
  },
  salary: {
    type: String,
    default: ''
  },
  closingDate: {
    type: Date,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for faster searches
vacancySchema.index({ title: 'text', location: 'text', role: 'text' });

module.exports = mongoose.model('Vacancy', vacancySchema);
