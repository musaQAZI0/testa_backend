# Quick Start Guide

Get the Testa Care backend up and running in minutes!

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)

## Step 1: Install Dependencies

Open a terminal in the backend directory and run:

```bash
npm install
```

This will install all required packages (Express, MongoDB, etc.)

## Step 2: Set Up Environment Variables

A `.env` file has been created for you with default values. Update the following if needed:

```env
# Email Configuration (Required for contact form)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com          # <- Update this
EMAIL_PASSWORD=your-app-password          # <- Update this
EMAIL_FROM=noreply@testacare.co.uk
EMAIL_TO=info@testacare.co.uk
```

### Gmail Setup (for contact form emails):
1. Enable 2-factor authentication on your Google account
2. Generate an App Password: [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Use the generated password in `EMAIL_PASSWORD`

**Note:** The backend will work without email configuration, but contact form emails won't be sent.

## Step 3: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
mongod
```

**Mac (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

## Step 4: Seed the Database

Populate the database with sample data (jobs, team members, testimonials, and an admin user):

```bash
npm run seed
```

This creates:
- 4 sample job listings
- 5 team members
- 2 testimonials
- 1 admin user: `admin@testacare.co.uk` / `admin123456`

## Step 5: Start the Server

```bash
npm run dev
```

You should see:
```
[INFO] Connected to MongoDB
[SUCCESS] Server is running on port 5000
[INFO] Environment: development
```

## Step 6: Test the API

Open your browser or Postman and test:

### Health Check
```
GET http://localhost:5000/api/health
```

### Get Jobs
```
GET http://localhost:5000/api/jobs
```

### Get Team Members
```
GET http://localhost:5000/api/team
```

### Login (to get auth token)
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@testacare.co.uk",
  "password": "admin123456"
}
```

## Success! 🎉

Your backend is now running at `http://localhost:5000`

## Next Steps

1. **Import Postman Collection**: Import `POSTMAN_COLLECTION.json` to test all endpoints
2. **Integrate with Frontend**: Follow `INTEGRATION.md` for React integration
3. **Customize**: Update seed data, add more endpoints, or modify existing ones
4. **Deploy**: See `README.md` for production deployment tips

## Common Issues

### MongoDB Connection Error
- **Problem**: `MongoDB connection error`
- **Solution**: Make sure MongoDB is running (`mongod` command)

### Port Already in Use
- **Problem**: `Port 5000 already in use`
- **Solution**: Change `PORT=5000` to another port in `.env`

### Email Errors
- **Problem**: Contact form not sending emails
- **Solution**: This is expected if email credentials aren't configured. Update `.env` with valid email settings.

### Permission Denied (File Upload)
- **Problem**: Cannot create uploads directory
- **Solution**: Ensure you have write permissions in the backend folder

## Available Scripts

- `npm start` - Start server (production mode)
- `npm run dev` - Start server with auto-restart (development mode)
- `npm run seed` - Populate database with sample data

## Project Structure

```
backend/
├── config/           # Configuration files
├── constants/        # Constants and messages
├── controllers/      # Route controllers
├── middleware/       # Custom middleware
├── models/          # Database models
├── routes/          # API routes
├── scripts/         # Utility scripts (seed, etc.)
├── utils/           # Helper functions
├── uploads/         # Uploaded files (created automatically)
├── server.js        # Main application file
└── .env            # Environment variables
```

## Need Help?

- Check the full documentation in `README.md`
- Review API endpoints in `POSTMAN_COLLECTION.json`
- See frontend integration guide in `INTEGRATION.md`

Happy coding! 🚀
