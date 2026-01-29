const mongoose = require('mongoose');

// Generate slug from provided name
const buildSlug = (name = '') =>
  name
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const teamMemberSchema = new mongoose.Schema({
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
  bio: {
    type: String,
    default: ''
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String
  },
  linkedIn: {
    type: String
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  slug: {
    type: String,
    unique: true,
    trim: true
  }
}, {
  timestamps: true
});

// Generate slug from name before saving
teamMemberSchema.pre('save', function(next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = buildSlug(this.name);
  }
  next();
});

// Ensure slug is updated when using findOneAndUpdate style operations
teamMemberSchema.pre('findOneAndUpdate', function(next) {
  const update = this.getUpdate() || {};
  const name = update.name || (update.$set && update.$set.name);

  if (name) {
    const slug = buildSlug(name);
    if (update.$set) {
      update.$set.slug = slug;
    } else {
      update.slug = slug;
    }
  }

  next();
});

// Index for ordering
teamMemberSchema.index({ order: 1, name: 1 });

module.exports = mongoose.model('TeamMember', teamMemberSchema);
