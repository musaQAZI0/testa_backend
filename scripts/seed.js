const mongoose = require('mongoose');
require('dotenv').config();

const Job = require('../models/Job');
const TeamMember = require('../models/TeamMember');
const Testimonial = require('../models/Testimonial');
const User = require('../models/User');

// Sample data
const jobs = [
  {
    title: 'Deputy Manager',
    location: 'Stoke-on-Trent',
    salary: '£37,512 - £40,287',
    type: 'DOE Full-time | Includes shifts & sleep-ins Solo EBD Home',
    details: 'Location: Stoke on Trent',
    description: 'We are looking for an experienced Deputy Manager to support the running of our residential home in Stoke-on-Trent.',
    category: 'management',
    status: 'active'
  },
  {
    title: 'Senior Residential Support Worker',
    location: 'Nantwich',
    salary: '£33,780 - £35,481 a year',
    type: 'Full-time | Includes evenings, weekends...',
    details: 'Location: Nantwich Pay: £33,780 - £35,481a year (depending on number of sleep in\'s) Type:',
    description: 'Join our team as a Senior Residential Support Worker in Nantwich.',
    category: 'senior',
    status: 'active'
  },
  {
    title: 'Residential Support Worker',
    location: 'Nantwich',
    salary: '£29,752 – £34,331',
    type: 'Full-time | Shifts incl. evenings,...',
    details: 'Location: Crewe/Nantwich Area Salary: £29,752 – £34,331 (DOE + sleep-ins + qualifications) Job Type:',
    description: 'Make a difference in the lives of young people as a Residential Support Worker.',
    category: 'residential',
    status: 'active'
  },
  {
    title: 'Residential Support Worker',
    location: 'Market Drayton',
    salary: '£29,752 – £34,331',
    type: 'Full-time | Shifts incl. evenings,...',
    details: 'Location: Market Drayton Area Salary: £29,752 – £34,331 (DOE + sleep-ins + qualifications) Job Type:',
    description: 'Exciting opportunity for a Residential Support Worker in Market Drayton.',
    category: 'residential',
    status: 'active'
  }
];

const teamMembers = [
  {
    name: 'Tommy Macdonald-Milner',
    role: 'Chair',
    image: '/assets/images/team-tommy.jpg',
    bio: 'Tommy leads our organization with passion and dedication.',
    order: 1,
    isActive: true
  },
  {
    name: 'John Anderson',
    role: 'Chief Executive Officer',
    image: '/assets/images/team-john.jpg',
    bio: 'John oversees all operations and strategic direction.',
    order: 2,
    isActive: true
  },
  {
    name: 'Richard Craner',
    role: 'Finance Director',
    image: '/assets/images/team-rcraner.jpg',
    bio: 'Richard manages our financial planning and compliance.',
    order: 3,
    isActive: true
  },
  {
    name: 'Hilary Jones',
    role: 'Director of Care',
    image: '/assets/images/team-hjones.jpg',
    bio: 'Hilary ensures the highest standards of care across all our homes.',
    order: 4,
    isActive: true
  },
  {
    name: 'Stelios Kiosses',
    role: 'Clinical Lead',
    image: '/assets/images/team-skiosses.jpg',
    bio: 'Stelios provides clinical leadership and therapeutic support.',
    order: 5,
    isActive: true
  }
];

const testimonials = [
  {
    name: 'Sarah Thompson',
    role: 'Senior Support Worker',
    image: '/assets/images/testimonial-1.jpg',
    testimonial: 'Working at Testa Care has been incredibly rewarding. The support and training provided helps me make a real difference in the lives of the young people we care for.',
    rating: 5,
    category: 'staff',
    order: 1,
    isActive: true
  },
  {
    name: 'Michael Roberts',
    role: 'Parent',
    image: '/assets/images/testimonial-2.jpg',
    testimonial: 'The care and attention my son has received has been exceptional. The team truly understands his needs and has helped him thrive.',
    rating: 5,
    category: 'parent',
    order: 2,
    isActive: true
  }
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@testacare.co.uk',
    password: 'admin123456',
    role: 'admin',
    isActive: true
  }
];

// Connect to database and seed
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/testa-care';

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await Job.deleteMany({});
    await TeamMember.deleteMany({});
    await Testimonial.deleteMany({});
    await User.deleteMany({});

    // Insert sample data
    console.log('Inserting sample data...');
    await Job.insertMany(jobs);
    console.log('✓ Jobs inserted');

    await TeamMember.insertMany(teamMembers);
    console.log('✓ Team members inserted');

    await Testimonial.insertMany(testimonials);
    console.log('✓ Testimonials inserted');

    await User.insertMany(users);
    console.log('✓ Users inserted (admin@testacare.co.uk / admin123456)');

    console.log('\nSeed completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Seed error:', error);
    process.exit(1);
  });
