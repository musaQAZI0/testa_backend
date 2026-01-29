# Testa Care Backend API

Backend API for the Testa Care website built with Node.js, Express, and MongoDB.

## Features

- RESTful API for managing jobs, contacts, team members, and testimonials
- JWT-based authentication and authorization
- Role-based access control (Admin, Editor, Viewer)
- Email notifications for contact form submissions
- File upload functionality for images
- Input validation and sanitization
- Rate limiting and security headers
- MongoDB database with Mongoose ODM

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/testa-care
JWT_SECRET=your-secret-key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
FRONTEND_URLS=http://localhost:3000,https://www.testacare.co.uk
```

## Running the Server

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## Seeding the Database

To populate the database with sample data:

```bash
npm run seed
```

This will create:
- Sample job listings
- Team members
- Testimonials
- Admin user (admin@testacare.co.uk / admin123456)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user (Admin only)
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/updatedetails` - Update user details (Protected)
- `PUT /api/auth/updatepassword` - Update password (Protected)
- `GET /api/auth/users` - Get all users (Admin only)
- `DELETE /api/auth/users/:id` - Delete user (Admin only)

### Jobs
- `GET /api/jobs` - Get all jobs (Public)
- `GET /api/jobs/:id` - Get single job (Public)
- `POST /api/jobs` - Create job (Admin/Editor)
- `PUT /api/jobs/:id` - Update job (Admin/Editor)
- `DELETE /api/jobs/:id` - Delete job (Admin)

Query parameters for GET /api/jobs:
- `status` - Filter by status (active, inactive, filled)
- `category` - Filter by category
- `location` - Search by location
- `search` - Full-text search

### Contact
- `POST /api/contact` - Submit contact form (Public)
- `GET /api/contact` - Get all contacts (Admin/Editor)
- `GET /api/contact/:id` - Get single contact (Admin/Editor)
- `PUT /api/contact/:id` - Update contact status (Admin/Editor)
- `DELETE /api/contact/:id` - Delete contact (Admin)

### Team Members
- `GET /api/team` - Get all team members (Public)
- `GET /api/team/:id` - Get single team member (Public)
- `GET /api/team/slug/:slug` - Get team member by slug (Public)
- `POST /api/team` - Create team member (Admin/Editor)
- `PUT /api/team/:id` - Update team member (Admin/Editor)
- `DELETE /api/team/:id` - Delete team member (Admin)

### Testimonials
- `GET /api/testimonials` - Get all testimonials (Public)
- `GET /api/testimonials/:id` - Get single testimonial (Public)
- `POST /api/testimonials` - Create testimonial (Admin/Editor)
- `PUT /api/testimonials/:id` - Update testimonial (Admin/Editor)
- `DELETE /api/testimonials/:id` - Delete testimonial (Admin)

### File Upload
- `POST /api/upload/image` - Upload single image (Admin/Editor)
- `POST /api/upload/images` - Upload multiple images (Admin/Editor)

### Health Check
- `GET /api/health` - Check server status (Public)

## Authentication

Protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

To get a token, login with valid credentials:

```bash
POST /api/auth/login
{
  "email": "admin@testacare.co.uk",
  "password": "admin123456"
}
```

## User Roles

- **Admin**: Full access to all endpoints
- **Editor**: Can create, read, and update content (no delete)
- **Viewer**: Read-only access to protected endpoints

## File Uploads

Images are uploaded to the `/uploads` directory and served statically at `/uploads/:filename`.

Supported formats: JPG, JPEG, PNG, GIF, WEBP
Maximum file size: 5MB (configurable in .env)

## Email Configuration

For Gmail, you need to:
1. Enable 2-factor authentication
2. Generate an app password
3. Use the app password in EMAIL_PASSWORD

For other providers, update EMAIL_HOST and EMAIL_PORT accordingly.

## Security Features

- Helmet.js for security headers
- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- Password hashing with bcrypt
- JWT token expiration
- CORS configuration
- File upload restrictions

## Error Handling

All errors return a JSON response with:
```json
{
  "success": false,
  "message": "Error message",
  "stack": "Stack trace (development only)"
}
```

## Database Models

### Job
- title, location, salary, type, details
- description, requirements, benefits
- status (active, inactive, filled)
- category, postedDate, closingDate

### Contact
- name, email, message
- status (new, read, replied, archived)
- ipAddress, userAgent
- replied, repliedAt, notes

### TeamMember
- name, role, image, bio
- email, phone, linkedIn
- order, isActive, slug

### Testimonial
- name, role, image, testimonial
- rating, isActive, order
- category (staff, parent, partner, other)

### User
- name, email, password
- role (admin, editor, viewer)
- isActive, lastLogin

## Development

The server uses nodemon for auto-restart during development. Any changes to `.js` files will automatically restart the server.

## Production Deployment

1. Set `NODE_ENV=production` in .env
2. Use a strong JWT_SECRET
3. Configure a production MongoDB instance
4. Set up proper email credentials
5. Configure CORS for your frontend domain
6. Use a process manager like PM2:

```bash
npm install -g pm2
pm2 start server.js --name testa-care-api
```

## License

ISC
