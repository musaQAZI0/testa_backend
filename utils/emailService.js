const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === 'true' || parseInt(process.env.EMAIL_PORT) === 465, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    },
    tls: {
      rejectUnauthorized: false // Allow self-signed certificates
    }
  });
};

// Send contact form email
exports.sendContactEmail = async (contactData) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO || 'Info@testacare.co.uk',
      subject: `New Contact Form Submission from ${contactData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2 style="color: #2c5f7c;">New Contact Form Submission</h2>

          <div style="background-color: #f5f5f5; padding: 20px; margin: 20px 0; border-left: 4px solid #EA8B3C;">
            <p><strong>Name:</strong> ${contactData.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${contactData.email}">${contactData.email}</a></p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #2c5f7c;">Message:</h3>
            <p style="white-space: pre-wrap;">${contactData.message}</p>
          </div>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">

          <p style="color: #666; font-size: 12px;">
            This email was sent from the Testa Care contact form.<br>
            Please reply directly to ${contactData.email} to respond to this inquiry.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Email error:', error);
    throw error;
  }
};

// Send auto-reply to user
exports.sendAutoReply = async (contactData) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: contactData.email,
      subject: 'Thank you for contacting Testa Care',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2 style="color: #2c5f7c;">Thank You for Contacting Us</h2>

          <p>Dear ${contactData.name},</p>

          <p>Thank you for getting in touch with Testa Care. We have received your message and will respond as soon as possible.</p>

          <div style="background-color: #f5f5f5; padding: 20px; margin: 20px 0; border-left: 4px solid #EA8B3C;">
            <p><strong>Your message:</strong></p>
            <p style="white-space: pre-wrap;">${contactData.message}</p>
          </div>

          <p>If you need immediate assistance, please contact us at:</p>
          <p>
            <strong>Email:</strong> <a href="mailto:Info@testacare.co.uk">Info@testacare.co.uk</a><br>
            <strong>Address:</strong> 52 St Georges Rd, Bolton, BL1 2DD
          </p>

          <p>Best regards,<br>The Testa Care Team</p>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">

          <p style="color: #666; font-size: 12px;">
            This is an automated message. Please do not reply to this email.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Auto-reply sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Auto-reply error:', error);
    // Don't throw error for auto-reply failures
    return null;
  }
};
