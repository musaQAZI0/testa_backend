const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createTestCandidate = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Check if test candidate already exists
    const existingUser = await User.findOne({ email: 'candidate@test.com' });

    if (existingUser) {
      console.log('Test candidate already exists!');
      console.log('Email: candidate@test.com');
      console.log('Password: TestPass123');
      process.exit(0);
    }

    // Create test candidate
    const testCandidate = await User.create({
      name: 'Test Candidate',
      email: 'candidate@test.com',
      password: 'TestPass123',
      role: 'candidate',
      provider: 'email',
      isActive: true
    });

    console.log('✅ Test candidate created successfully!');
    console.log('');
    console.log('=================================');
    console.log('CANDIDATE LOGIN CREDENTIALS:');
    console.log('=================================');
    console.log('Email: candidate@test.com');
    console.log('Password: TestPass123');
    console.log('=================================');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('Error creating test candidate:', error);
    process.exit(1);
  }
};

createTestCandidate();
