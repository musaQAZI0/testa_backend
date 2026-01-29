# Frontend Integration Guide

This guide shows how to integrate the backend API with your React frontend.

## Setup

### 1. Install Axios in your React app

```bash
npm install axios
```

### 2. Create an API service

Create a file `src/services/api.js`:

```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### 3. Add environment variable

Create `.env` in your React app root:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Usage Examples

### Contact Form Integration

Update your `ContactUs.js` component:

```javascript
import React, { useState } from 'react';
import api from '../services/api';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await api.post('/contact', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-us flex relative min-h-screen">
      {/* ... existing JSX ... */}

      <form className="form" onSubmit={handleSubmit}>
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            Thank you for contacting us! We'll get back to you soon.
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Name Field */}
        <div className="form-group mb-6">
          <label className="block text-lg text-white mb-2" htmlFor="name">
            Your name
          </label>
          <input
            className="w-full px-4 py-3 bg-white border-0"
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email Field */}
        <div className="form-group mb-6">
          <label className="block text-lg text-white mb-2" htmlFor="email">
            Your email address
          </label>
          <input
            className="w-full px-4 py-3 bg-white border-0"
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Message Field */}
        <div className="form-group mb-6">
          <label className="block text-lg text-white mb-2" htmlFor="message">
            Your message
          </label>
          <textarea
            className="w-full px-4 py-3 bg-white border-0"
            rows="6"
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit Button */}
        <div className="form__btn flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="rounded-full border-2 border-orange-500 text-white hover:bg-orange-500 px-8 py-3 text-lg font-medium transition duration-300 disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactUs;
```

### Fetching Jobs

Update your `JobListingsCarousel.js`:

```javascript
import { useState, useEffect } from 'react';
import api from '../services/api';

const JobListingsCarousel = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get('/jobs?status=active');
        setJobs(response.data.data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <div className="py-16 text-center">Loading jobs...</div>;
  }

  if (jobs.length === 0) {
    return <div className="py-16 text-center">No jobs available</div>;
  }

  // ... rest of your component logic
};
```

### Fetching Team Members

Create a custom hook `src/hooks/useTeam.js`:

```javascript
import { useState, useEffect } from 'react';
import api from '../services/api';

export const useTeam = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await api.get('/team');
        setTeam(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch team');
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return { team, loading, error };
};
```

Use in your component:

```javascript
import { useTeam } from '../hooks/useTeam';

const OurTeamContent = () => {
  const { team, loading, error } = useTeam();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="py-16 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member._id} className="group">
              <img src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
```

### Fetching Testimonials

Create `src/hooks/useTestimonials.js`:

```javascript
import { useState, useEffect } from 'react';
import api from '../services/api';

export const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await api.get('/testimonials');
        setTestimonials(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch testimonials');
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return { testimonials, loading, error };
};
```

### Authentication

Create `src/context/AuthContext.js`:

```javascript
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      loadUser();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUser = async () => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data.data);
    } catch (error) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', response.data.token);
    setUser(response.data.data);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};
```

Wrap your app with AuthProvider in `src/App.js`:

```javascript
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* Your routes */}
      </Router>
    </AuthProvider>
  );
}
```

### Protected Admin Routes

Create `src/components/ProtectedRoute.js`:

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole && user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
```

Use in your routes:

```javascript
<Route
  path="/admin"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

## API Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "count": 10
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

## CORS Configuration

Make sure your backend `.env` has:
```env
FRONTEND_URL=http://localhost:3000
```

For production, update to your production frontend URL.

## Complete Integration Checklist

- [ ] Install axios in React app
- [ ] Create api.js service file
- [ ] Add REACT_APP_API_URL to .env
- [ ] Update ContactUs component with API integration
- [ ] Update JobListingsCarousel with API integration
- [ ] Create hooks for team and testimonials
- [ ] Implement AuthContext for authentication
- [ ] Create ProtectedRoute component for admin routes
- [ ] Update backend FRONTEND_URL for CORS
- [ ] Test all API endpoints
- [ ] Handle loading and error states
- [ ] Add proper error messages to users

## Testing

Test your integration:

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `npm start`
3. Test the contact form
4. Verify jobs are loading
5. Check team members display
6. Test testimonials
7. Try logging in as admin
