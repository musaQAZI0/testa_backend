const Contact = require('../models/Contact');
const { sendContactEmail, sendAutoReply } = require('../utils/emailService');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
exports.submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // Get IP and User Agent
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];

    // Create contact record
    const contact = await Contact.create({
      name,
      email,
      message,
      ipAddress,
      userAgent
    });

    // Send emails (don't wait for them to complete)
    sendContactEmail({ name, email, message })
      .catch(err => console.error('Failed to send notification email:', err));

    sendAutoReply({ name, email, message })
      .catch(err => console.error('Failed to send auto-reply:', err));

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting us. We will get back to you soon.',
      data: {
        id: contact._id
      }
    });
  } catch (error) {
    next(error);
  }
};
