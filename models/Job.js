const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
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
  salary: {
    type: String,
    required: [true, 'Salary information is required'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Job type is required'],
    trim: true
  },
  details: {
    type: String,
    required: [true, 'Job details are required']
  },
  description: {
    type: String,
    default: ''
  },
  requirements: [{
    type: String
  }],
  benefits: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'filled'],
    default: 'active'
  },
  postedDate: {
    type: Date,
    default: Date.now
  },
  closingDate: {
    type: Date
  },
  category: {
    type: String,
    enum: ['residential', 'senior', 'management', 'therapy', 'education', 'other'],
    default: 'other'
  }
}, {
  timestamps: true
});

// Index for searching
jobSchema.index({ title: 'text', location: 'text', details: 'text' });

module.exports = mongoose.model('Job', jobSchema);
