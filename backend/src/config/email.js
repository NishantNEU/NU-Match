export const sendVerificationEmail = async (email, token) => {
  const transporter = createTransporter();
  
  // ✅ Make sure this matches your frontend route
  const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
  
  console.log('📧 Sending verification email to:', email);
  console.log('🔗 Verification URL:', verificationUrl); // ✅ ADD THIS LOG
  
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Verify Your Northeastern Valentine Account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Welcome to Northeastern Valentine! ❤️</h2>
        <p>Click the button below to verify your email address:</p>
        <a href="${verificationUrl}" 
           style="display: inline-block; padding: 12px 24px; background-color: #d41b2c; 
                  color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">
          Verify Email
        </a>
        <p>Or copy this link: <br><a href="${verificationUrl}">${verificationUrl}</a></p>
        <p><strong>Token:</strong> ${token}</p>
        <p>This link will expire in 24 hours.</p>
        <p>If you didn't create this account, please ignore this email.</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Verification email sent to:', email);
    console.log('🔑 Verification token:', token); // ✅ ADD THIS - for manual testing
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    throw error;
  }
};
