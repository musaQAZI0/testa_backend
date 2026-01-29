const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const LinkedInStrategy = require('passport-linkedin-oauth2').Strategy;
const User = require('../models/User');

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Google OAuth Strategy (only if credentials are provided)
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_ID !== 'your-google-client-id.apps.googleusercontent.com') {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/google/callback',
        proxy: true
      },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user already exists with this Google ID
        let user = await User.findOne({ googleId: profile.id });

        if (user) {
          // Update last login
          user.lastLogin = Date.now();
          await user.save();
          return done(null, user);
        }

        // Check if user exists with this email
        user = await User.findOne({ email: profile.emails[0].value });

        if (user) {
          // Link Google account to existing user
          user.googleId = profile.id;
          user.provider = 'google';
          user.profilePicture = profile.photos && profile.photos[0] ? profile.photos[0].value : null;
          user.lastLogin = Date.now();
          await user.save();
          return done(null, user);
        }

        // Create new user
        user = await User.create({
          googleId: profile.id,
          email: profile.emails[0].value,
          name: profile.displayName,
          provider: 'google',
          profilePicture: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
          role: 'candidate',
          lastLogin: Date.now()
        });

        done(null, user);
      } catch (error) {
        done(error, null);
      }
    }
    )
  );
}

// LinkedIn OAuth Strategy (only if credentials are provided)
if (process.env.LINKEDIN_CLIENT_ID && process.env.LINKEDIN_CLIENT_ID !== 'your-linkedin-client-id') {
  passport.use(
    new LinkedInStrategy(
      {
        clientID: process.env.LINKEDIN_CLIENT_ID,
        clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
        callbackURL: process.env.LINKEDIN_CALLBACK_URL || '/api/auth/linkedin/callback',
        scope: ['r_emailaddress', 'r_liteprofile'],
        proxy: true
      },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user already exists with this LinkedIn ID
        let user = await User.findOne({ linkedInId: profile.id });

        if (user) {
          // Update last login
          user.lastLogin = Date.now();
          await user.save();
          return done(null, user);
        }

        // Get email from profile
        const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;

        if (!email) {
          return done(new Error('No email found in LinkedIn profile'), null);
        }

        // Check if user exists with this email
        user = await User.findOne({ email });

        if (user) {
          // Link LinkedIn account to existing user
          user.linkedInId = profile.id;
          user.provider = 'linkedin';
          user.profilePicture = profile.photos && profile.photos[0] ? profile.photos[0].value : null;
          user.lastLogin = Date.now();
          await user.save();
          return done(null, user);
        }

        // Create new user
        const displayName = profile.displayName ||
                          `${profile.name?.givenName || ''} ${profile.name?.familyName || ''}`.trim();

        user = await User.create({
          linkedInId: profile.id,
          email,
          name: displayName,
          provider: 'linkedin',
          profilePicture: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
          role: 'candidate',
          lastLogin: Date.now()
        });

        done(null, user);
      } catch (error) {
        done(error, null);
      }
    }
    )
  );
}

module.exports = passport;
