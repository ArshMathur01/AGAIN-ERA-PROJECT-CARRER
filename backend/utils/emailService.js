const nodemailer = require('nodemailer');

/**
 * Email Service for AGAIN WISE Authentication
 * Handles verification emails, password resets, and welcome messages
 */

// Create reusable transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: process.env.SMTP_PORT || 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });
};

/**
 * Send email verification link
 */
const sendVerificationEmail = async (email, name, verificationToken) => {
    const transporter = createTransporter();
    const verificationUrl = `${process.env.CLIENT_URL}/verify-email.html?token=${verificationToken}`;

    const mailOptions = {
        from: `"AGAIN WISE" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
        to: email,
        subject: '🚀 Verify Your AGAIN WISE Account',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        background: linear-gradient(135deg, #050507 0%, #0a0a0e 100%);
                        margin: 0;
                        padding: 0;
                    }
                    .container {
                        max-width: 600px;
                        margin: 40px auto;
                        background: rgba(255, 255, 255, 0.05);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        border-radius: 20px;
                        padding: 40px;
                        color: #e0e0e0;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                    }
                    .logo {
                        font-size: 32px;
                        font-weight: bold;
                        background: linear-gradient(90deg, #00f3ff, #bc13fe);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        margin-bottom: 10px;
                    }
                    .content {
                        line-height: 1.8;
                        font-size: 16px;
                    }
                    .btn {
                        display: inline-block;
                        padding: 15px 40px;
                        background: linear-gradient(45deg, #00f3ff, #bc13fe);
                        color: #000;
                        text-decoration: none;
                        border-radius: 50px;
                        font-weight: bold;
                        margin: 20px 0;
                        text-align: center;
                    }
                    .btn-container {
                        text-align: center;
                        margin: 30px 0;
                    }
                    .footer {
                        margin-top: 30px;
                        padding-top: 20px;
                        border-top: 1px solid rgba(255, 255, 255, 0.1);
                        font-size: 12px;
                        color: rgba(255, 255, 255, 0.5);
                        text-align: center;
                    }
                    .highlight {
                        color: #00f3ff;
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div class="logo">AGAIN WISE</div>
                        <p style="color: rgba(255, 255, 255, 0.7);">AI • ML • Data Science Platform</p>
                    </div>
                    <div class="content">
                        <h2 style="color: #fff;">Welcome to the AGAIN WISE Universe, ${name}! 🌟</h2>
                        <p>We're excited to have you join our community of innovators, learners, and builders.</p>
                        <p>To activate your account and start your AI journey, please verify your email address by clicking the button below:</p>
                        
                        <div class="btn-container">
                            <a href="${verificationUrl}" class="btn">Verify Email Address</a>
                        </div>
                        
                        <p style="font-size: 14px; color: rgba(255, 255, 255, 0.6);">
                            Or copy and paste this link into your browser:<br>
                            <span class="highlight">${verificationUrl}</span>
                        </p>
                        
                        <p style="margin-top: 20px;">This verification link will expire in <span class="highlight">24 hours</span>.</p>
                        
                        <p>If you didn't create this account, please disregard this email.</p>
                    </div>
                    <div class="footer">
                        <p>© 2025 AGAIN WISE. All rights reserved.</p>
                        <p>Building the future of AI, one learner at a time.</p>
                    </div>
                </div>
            </body>
            </html>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ Verification email sent to ${email}`);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending verification email:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Send password reset email
 */
const sendResetEmail = async (email, name, resetToken) => {
    const transporter = createTransporter();
    const resetUrl = `${process.env.CLIENT_URL}/reset-password.html?token=${resetToken}`;

    const mailOptions = {
        from: `"AGAIN WISE" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
        to: email,
        subject: '🔐 Reset Your AGAIN WISE Password',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        background: linear-gradient(135deg, #050507 0%, #0a0a0e 100%);
                        margin: 0;
                        padding: 0;
                    }
                    .container {
                        max-width: 600px;
                        margin: 40px auto;
                        background: rgba(255, 255, 255, 0.05);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        border-radius: 20px;
                        padding: 40px;
                        color: #e0e0e0;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                    }
                    .logo {
                        font-size: 32px;
                        font-weight: bold;
                        background: linear-gradient(90deg, #00f3ff, #bc13fe);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        margin-bottom: 10px;
                    }
                    .content {
                        line-height: 1.8;
                        font-size: 16px;
                    }
                    .btn {
                        display: inline-block;
                        padding: 15px 40px;
                        background: linear-gradient(45deg, #00f3ff, #bc13fe);
                        color: #000;
                        text-decoration: none;
                        border-radius: 50px;
                        font-weight: bold;
                        margin: 20px 0;
                    }
                    .btn-container {
                        text-align: center;
                        margin: 30px 0;
                    }
                    .warning {
                        background: rgba(255, 77, 77, 0.1);
                        border-left: 4px solid #ff4d4d;
                        padding: 15px;
                        margin: 20px 0;
                        border-radius: 8px;
                    }
                    .footer {
                        margin-top: 30px;
                        padding-top: 20px;
                        border-top: 1px solid rgba(255, 255, 255, 0.1);
                        font-size: 12px;
                        color: rgba(255, 255, 255, 0.5);
                        text-align: center;
                    }
                    .highlight {
                        color: #00f3ff;
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div class="logo">AGAIN WISE</div>
                        <p style="color: rgba(255, 255, 255, 0.7);">AI • ML • Data Science Platform</p>
                    </div>
                    <div class="content">
                        <h2 style="color: #fff;">Password Reset Request</h2>
                        <p>Hi ${name},</p>
                        <p>We received a request to reset your AGAIN WISE account password. Click the button below to create a new password:</p>
                        
                        <div class="btn-container">
                            <a href="${resetUrl}" class="btn">Reset Password</a>
                        </div>
                        
                        <p style="font-size: 14px; color: rgba(255, 255, 255, 0.6);">
                            Or copy and paste this link into your browser:<br>
                            <span class="highlight">${resetUrl}</span>
                        </p>
                        
                        <div class="warning">
                            <strong>⚠️ Security Notice:</strong><br>
                            This reset link will expire in <span class="highlight">1 hour</span>.<br>
                            If you didn't request this reset, please ignore this email and your password will remain unchanged.
                        </div>
                    </div>
                    <div class="footer">
                        <p>© 2025 AGAIN WISE. All rights reserved.</p>
                        <p>Need help? Contact us at support@againwise.com</p>
                    </div>
                </div>
            </body>
            </html>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ Password reset email sent to ${email}`);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending reset email:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Send welcome email after successful verification
 */
const sendWelcomeEmail = async (email, name, role) => {
    const transporter = createTransporter();

    const mailOptions = {
        from: `"AGAIN WISE" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
        to: email,
        subject: '🎉 Welcome to AGAIN WISE - Your Journey Begins!',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        background: linear-gradient(135deg, #050507 0%, #0a0a0e 100%);
                        margin: 0;
                        padding: 0;
                    }
                    .container {
                        max-width: 600px;
                        margin: 40px auto;
                        background: rgba(255, 255, 255, 0.05);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        border-radius: 20px;
                        padding: 40px;
                        color: #e0e0e0;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                    }
                    .logo {
                        font-size: 32px;
                        font-weight: bold;
                        background: linear-gradient(90deg, #00f3ff, #bc13fe);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        margin-bottom: 10px;
                    }
                    .content {
                        line-height: 1.8;
                        font-size: 16px;
                    }
                    .feature-box {
                        background: rgba(255, 255, 255, 0.03);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        border-radius: 12px;
                        padding: 20px;
                        margin: 15px 0;
                    }
                    .btn {
                        display: inline-block;
                        padding: 15px 40px;
                        background: linear-gradient(45deg, #00f3ff, #bc13fe);
                        color: #000;
                        text-decoration: none;
                        border-radius: 50px;
                        font-weight: bold;
                        margin: 20px 0;
                    }
                    .btn-container {
                        text-align: center;
                        margin: 30px 0;
                    }
                    .footer {
                        margin-top: 30px;
                        padding-top: 20px;
                        border-top: 1px solid rgba(255, 255, 255, 0.1);
                        font-size: 12px;
                        color: rgba(255, 255, 255, 0.5);
                        text-align: center;
                    }
                    .highlight {
                        color: #00f3ff;
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div class="logo">AGAIN WISE</div>
                        <p style="color: rgba(255, 255, 255, 0.7);">AI • ML • Data Science Platform</p>
                    </div>
                    <div class="content">
                        <h2 style="color: #fff;">🎉 Account Verified Successfully!</h2>
                        <p>Hi ${name},</p>
                        <p>Welcome to AGAIN WISE! Your account as a <span class="highlight">${role}</span> is now fully activated.</p>
                        
                        <h3 style="color: #00f3ff; margin-top: 30px;">🚀 What's Next?</h3>
                        
                        <div class="feature-box">
                            <strong>📚 Explore Our Resources</strong><br>
                            Access curated books, tutorials, and learning paths tailored for AI enthusiasts.
                        </div>
                        
                        <div class="feature-box">
                            <strong>🤖 AI Career Bot</strong><br>
                            Get personalized career advice powered by advanced AI technology.
                        </div>
                        
                        <div class="feature-box">
                            <strong>🎯 Daily AI Prompts</strong><br>
                            Sharpen your skills with daily challenges and prompts.
                        </div>
                        
                        <div class="feature-box">
                            <strong>🛠️ ML Tools Library</strong><br>
                            Discover powerful tools to accelerate your projects.
                        </div>
                        
                        <div class="btn-container">
                            <a href="${process.env.CLIENT_URL}/dashboard.html" class="btn">Launch Dashboard</a>
                        </div>
                        
                        <p style="margin-top: 30px; font-style: italic; color: rgba(255, 255, 255, 0.7);">
                            "The best way to predict the future is to create it." - Let's build amazing things together!
                        </p>
                    </div>
                    <div class="footer">
                        <p>© 2025 AGAIN WISE. All rights reserved.</p>
                        <p>Questions? Reach out to us anytime at support@againwise.com</p>
                    </div>
                </div>
            </body>
            </html>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ Welcome email sent to ${email}`);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending welcome email:', error);
        return { success: false, error: error.message };
    }
};

module.exports = {
    sendVerificationEmail,
    sendResetEmail,
    sendWelcomeEmail,
};
