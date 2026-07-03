import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '')
    });
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error: error.message };
  }
};

export const emailTemplates = {
  inquiryReply: (name, subject, reply) => ({
    subject: `Re: ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">AI Solutions</h2>
        <p>Dear ${name},</p>
        <p>Thank you for contacting us. Here is our response to your inquiry regarding "<strong>${subject}</strong>":</p>
        <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <p>${reply}</p>
        </div>
        <p>If you have further questions, feel free to reach out.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  }),

  welcomeEmail: (name, email, tempPassword) => ({
    subject: 'Welcome to AI Solutions - Your Account Credentials',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Welcome to AI Solutions!</h2>
        <p>Dear ${name},</p>
        <p>Your admin account has been created. Here are your credentials:</p>
        <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <p><strong>Username:</strong> ${email}</p>
          <p><strong>Password:</strong> ${tempPassword}</p>
        </div>
        <p style="color: #dc2626;">Please change your password after first login.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  }),

  accountUpdated: (name) => ({
    subject: 'Account Updated - AI Solutions',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Account Updated</h2>
        <p>Dear ${name},</p>
        <p>Your account information has been updated successfully.</p>
        <p>If you did not make this change, please contact the administrator immediately.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  }),

  accountDeleted: (name) => ({
    subject: 'Account Deleted - AI Solutions',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">Account Deleted</h2>
        <p>Dear ${name},</p>
        <p>Your account has been deleted from AI Solutions.</p>
        <p>If you believe this was done in error, please contact us.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  }),

  passwordReset: (name, resetUrl) => ({
    subject: 'Password Reset Request - AI Solutions',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Password Reset</h2>
        <p>Dear ${name},</p>
        <p>You requested a password reset. Click the link below:</p>
        <a href="${resetUrl}" style="display: inline-block; background: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px 0;">Reset Password</a>
        <p style="color: #666;">This link expires in 15 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `
  }),

  contactConfirmation: (name, referenceNumber) => ({
    subject: `Inquiry Received - ${referenceNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Inquiry Received</h2>
        <p>Dear ${name},</p>
        <p>Thank you for contacting AI Solutions. Your inquiry has been received.</p>
        <p><strong>Reference Number:</strong> ${referenceNumber}</p>
        <p>Our team will respond within 24-48 hours.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  }),

  quotationConfirmation: (name, referenceNumber, solutionTitle) => ({
    subject: `Quotation Request Received - ${referenceNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #F97316;">Quotation Request Received</h2>
        <p>Dear ${name},</p>
        <p>Thank you for your interest in our <strong>${solutionTitle}</strong> solution.</p>
        <p>Your quotation request has been received and is being reviewed by our team.</p>
        <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <p><strong>Reference Number:</strong> ${referenceNumber}</p>
          <p><strong>Solution:</strong> ${solutionTitle}</p>
        </div>
        <p>Our team will prepare a customized quotation and respond within 24-48 hours.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  }),

  quotationReply: (name, solutionTitle, reply) => ({
    subject: `Quotation Response - ${solutionTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #F97316;">Quotation Response</h2>
        <p>Dear ${name},</p>
        <p>Thank you for your interest in our <strong>${solutionTitle}</strong> solution. Here is our response:</p>
        <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <p>${reply}</p>
        </div>
        <p>If you have further questions or would like to proceed, please don't hesitate to reach out.</p>
        <p>Best regards,<br/>AI Solutions Team</p>
      </div>
    `
  })
};
