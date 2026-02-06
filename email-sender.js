// Task 5: Send email using nodemailer package
// Note: Run "npm install nodemailer" before executing this file
const nodemailer = require('nodemailer');

// Create a transporter with dummy identities
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your_email@gmail.com',
    pass: 'your_app_password'
  }
});

// Email options
const mailOptions = {
  from: 'your_email@gmail.com',
  to: 'recipient@example.com',
  subject: 'Test Email from Node.js',
  html: '<h1>Hello from Node.js!</h1><p>This is a test email sent using Nodemailer.</p>'
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error sending email:', error);
  } else {
    console.log('Email sent successfully!');
    console.log('Response:', info.response);
  }
});
