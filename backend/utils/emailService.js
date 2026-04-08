import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Configure the email transporter using Gmail service.
 * Note: Requires App Password from Google Account.
 */
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Sends a welcome email to the newly registered user.
 * @param {string} toEmail - The user's email address.
 * @param {string} name - The user's name.
 */
export const sendWelcomeEmail = async (toEmail, name) => {
  const mailOptions = {
    from: `"Probey App" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Welcome to Probey App! - Registration Successful',
    text: `Hello ${name || 'User'},\n\nWelcome to Probey App! Your registration was successful and you have successfully logged in.\n\nBest regards,\nThe Probey Team`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
        <h2 style="color: #4A90E2;">Welcome to Probey App, ${name || 'User'}!</h2>
        <p>We are excited to have you on board.</p>
        <p>Your account has been successfully created and you have logged in to our platform.</p>
        <p style="margin-top: 20px;">If you have any questions, feel free to reply to this email.</p>
        <br>
        <p>Best regards,</p>
        <p><strong>The Probey Team</strong></p>
      </div>
    `,
  };

  console.log(`Attempting to send welcome email to: ${toEmail}`);
  console.log(`Using EMAIL_USER: ${process.env.EMAIL_USER}`);
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('CRITICAL: EMAIL_USER or EMAIL_PASS is missing in the environment!');
    return { success: false, error: 'Missing environment variables' };
  }

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('--- Email Result: SUCCESS ---');
    console.log('Message ID:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('--- Email Result: FAILED ---');
    console.error('Error Details:', error);
    return { success: false, error: error.message };
  }
};
