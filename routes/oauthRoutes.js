const express = require('express');
const passport = require('passport');
const { googleCallback, linkedInCallback, oauthFailure } = require('../controllers/oauthController');

const router = express.Router();

// Google OAuth routes
router.get('/google',
  passport.authenticate('google', {
    scope: ['profile', 'email']
  })
);

router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/api/auth/oauth/failure',
    session: false
  }),
  googleCallback
);

// LinkedIn OAuth routes
router.get('/linkedin',
  passport.authenticate('linkedin', {
    scope: ['r_emailaddress', 'r_liteprofile']
  })
);

router.get('/linkedin/callback',
  passport.authenticate('linkedin', {
    failureRedirect: '/api/auth/oauth/failure',
    session: false
  }),
  linkedInCallback
);

// OAuth failure route
router.get('/oauth/failure', oauthFailure);

module.exports = router;
