const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Image is required']
  },
  testimonial: {
    type: String,
    required: [true, 'Testimonial text is required']
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    enum: ['staff', 'parent', 'partner', 'other'],
    default: 'staff'
  }
}, {
  timestamps: true
});

// Index for filtering and ordering
testimonialSchema.index({ isActive: 1, order: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
