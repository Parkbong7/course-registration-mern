// config/email.js
// Sets up the Nodemailer transporter using SMTP credentials from .env

const nodemailer = require("nodemailer");

// Create a reusable transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Sends an enrollment confirmation email to the student.
 * @param {string} toEmail   - Student's email address
 * @param {string} studentName - Student's full name
 * @param {string} courseName  - Course title
 * @param {string} instructor  - Instructor name
 */
const sendEnrollmentEmail = async (toEmail, studentName, courseName, instructor) => {
  const mailOptions = {
    from: `"Course Registration System" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `Enrollment Confirmed: ${courseName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Enrollment Confirmation</h2>
        <p>Hi <strong>${studentName}</strong>,</p>
        <p>You have successfully enrolled in the following course:</p>
        <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding:8px; background:#f5f5f5; font-weight:bold;">Course</td><td style="padding:8px;">${courseName}</td></tr>
          <tr><td style="padding:8px; background:#f5f5f5; font-weight:bold;">Instructor</td><td style="padding:8px;">${instructor}</td></tr>
        </table>
        <p>Good luck with your studies! 🎓</p>
        <hr style="border:none; border-top:1px solid #e0e0e0; margin: 24px 0;" />
        <p style="color:#999; font-size:12px;">Online Course Registration System</p>
      </div>
    `,
  };

  // Send the email — throws an error if sending fails
  await transporter.sendMail(mailOptions);
};

module.exports = { sendEnrollmentEmail };
