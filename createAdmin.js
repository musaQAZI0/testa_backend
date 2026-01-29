const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@testacare.co.uk' });

    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Email: admin@testacare.co.uk');
      console.log('Password: Admin@123');
      process.exit(0);
    }

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@testacare.co.uk',
      password: 'Admin@123',
      role: 'admin',
      provider: 'email',
      isActive: true
    });

    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('=================================');
    console.log('ADMIN LOGIN CREDENTIALS:');
    console.log('=================================');
    console.log('Email: admin@testacare.co.uk');
    console.log('Password: Admin@123');
    console.log('=================================');
    console.log('');
    console.log('⚠️  IMPORTANT: Please change this password after first login!');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
};

createAdmin();
