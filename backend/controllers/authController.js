const bcrypt = require('bcrypt');
const crypto = require('crypto');
const db = require('../config/db');
const { generateToken } = require('../utils/tokens');
const { sendVerificationEmail, sendResetEmail, sendWelcomeEmail } = require('../utils/emailService');
const { validatePasswordStrength } = require('../utils/passwordValidator');

/**
 * Smart, human-like error messages
 */
const smartErrors = {
    emailExists: "Looks like you're already part of the AGAIN WISE family! Try logging in instead.",
    invalidCredentials: "Hmm, those credentials don't match our records. Double-check and try again?",
    userNotFound: "We couldn't find an account with that email. Want to create one?",
    weakPassword: "Your password needs to be stronger to protect your account. Mix in some uppercase, numbers, and special characters!",
    emailNotVerified: "Almost there! Please verify your email first. Check your inbox for the verification link.",
    tokenExpired: "This link has expired. No worries—request a new one and we'll get you sorted!",
    invalidToken: "This link doesn't seem to be valid. Try requesting a fresh one.",
};

// @desc    Register new user with progressive signup
// @route   POST /api/auth/signup
exports.signup = async (req, res, next) => {
    const { name, email, password, role = 'Student' } = req.body;

    try {
        // Check if user exists
        const userExists = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: smartErrors.emailExists });
        }

        // Validate password strength
        const passwordCheck = validatePasswordStrength(password);
        if (!passwordCheck.isValid) {
            return res.status(400).json({
                message: smartErrors.weakPassword,
                strength: passwordCheck
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Generate verification token
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

        // Create user
        const newUser = await db.query(
            `INSERT INTO users (name, email, password_hash, role, verification_token, verification_token_expires) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING id, name, email, role, email_verified, created_at`,
            [name, email, hashedPassword, role, verificationToken, verificationTokenExpires]
        );

        const user = newUser.rows[0];

        // Send verification email
        await sendVerificationEmail(email, name, verificationToken);

        // Generate token
        const token = generateToken(user.id);

        // Set cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.status(201).json({
            success: true,
            message: `Welcome aboard, ${name}! 🚀 Check your email to verify your account.`,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                emailVerified: user.email_verified,
            },
            token,
        });
    } catch (error) {
        console.error('Signup error:', error);
        next(error);
    }
};

// @desc    Verify email address
// @route   GET /api/auth/verify-email/:token
exports.verifyEmail = async (req, res, next) => {
    const { token } = req.params;

    try {
        const result = await db.query(
            'SELECT * FROM users WHERE verification_token = $1 AND verification_token_expires > NOW()',
            [token]
        );
        const user = result.rows[0];

        if (!user) {
            return res.status(400).json({
                success: false,
                message: smartErrors.tokenExpired
            });
        }

        // Update user as verified
        await db.query(
            'UPDATE users SET email_verified = TRUE, verification_token = NULL, verification_token_expires = NULL WHERE id = $1',
            [user.id]
        );

        // Send welcome email
        await sendWelcomeEmail(user.email, user.name, user.role);

        res.json({
            success: true,
            message: `🎉 Email verified successfully! Welcome to AGAIN WISE, ${user.name}!`,
        });
    } catch (error) {
        console.error('Email verification error:', error);
        next(error);
    }
};

// @desc    Resend verification email
// @route   POST /api/auth/resend-verification
exports.resendVerification = async (req, res, next) => {
    try {
        const result = await db.query('SELECT * FROM users WHERE id = $1', [req.user.id]);
        const user = result.rows[0];

        if (!user) {
            return res.status(404).json({ message: smartErrors.userNotFound });
        }

        if (user.email_verified) {
            return res.status(400).json({ message: 'Your email is already verified!' });
        }

        // Generate new verification token
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

        await db.query(
            'UPDATE users SET verification_token = $1, verification_token_expires = $2 WHERE id = $3',
            [verificationToken, verificationTokenExpires, user.id]
        );

        // Send verification email
        await sendVerificationEmail(user.email, user.name, verificationToken);

        res.json({
            success: true,
            message: 'Verification email sent! Check your inbox.',
        });
    } catch (error) {
        console.error('Resend verification error:', error);
        next(error);
    }
};

// @desc    Login user
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        // Check for user
        const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
            console.warn(`[SECURITY] Failed login attempt: User not found for email ${email}`);
            return res.status(400).json({ message: smartErrors.invalidCredentials });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            console.warn(`[SECURITY] Failed login attempt: Invalid password for email ${email}`);
            return res.status(400).json({ message: smartErrors.invalidCredentials });
        }

        // Check if email is verified (optional - you can enforce this)
        // if (!user.email_verified) {
        //     return res.status(400).json({ message: smartErrors.emailNotVerified });
        // }

        // Update last login
        await db.query('UPDATE users SET last_login = NOW() WHERE id = $1', [user.id]);

        // Generate token
        const token = generateToken(user.id);

        // Set cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        // AI-powered welcome message
        const welcomeMessages = [
            `Welcome back, ${user.name}! Ready to train your next model?`,
            `Hey ${user.name}! Let's build something amazing today.`,
            `${user.name} is back! Time to explore the ML universe.`,
            `Great to see you, ${user.name}! Your next breakthrough awaits.`,
        ];
        const randomWelcome = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];

        res.json({
            success: true,
            message: randomWelcome,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                emailVerified: user.email_verified,
                lastLogin: user.last_login,
            },
            token,
        });
    } catch (error) {
        console.error('Login error:', error);
        next(error);
    }
};

// @desc    Logout user
// @route   POST /api/auth/logout
exports.logout = (req, res) => {
    res.cookie('token', '', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({
        success: true,
        message: 'Logged out successfully. See you soon! 👋'
    });
};

// @desc    Get current user
// @route   GET /api/auth/me
exports.getMe = async (req, res, next) => {
    try {
        const result = await db.query(
            'SELECT id, name, email, role, email_verified, last_login, created_at FROM users WHERE id = $1',
            [req.user.id]
        );
        const user = result.rows[0];

        if (!user) {
            return res.status(404).json({ message: smartErrors.userNotFound });
        }

        res.json({
            success: true,
            user,
        });
    } catch (error) {
        console.error('Get user error:', error);
        next(error);
    }
};

// @desc    Forgot Password
// @route   POST /api/auth/forgot-password
exports.forgotPassword = async (req, res, next) => {
    const { email } = req.body;

    try {
        const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
            // Don't reveal if user exists for security
            return res.status(200).json({
                success: true,
                message: 'If that email is registered, you\'ll receive a reset link shortly.'
            });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

        await db.query(
            'UPDATE users SET reset_token = $1, reset_token_expires = $2 WHERE id = $3',
            [resetToken, resetTokenExpires, user.id]
        );

        // Send reset email
        await sendResetEmail(user.email, user.name, resetToken);

        res.status(200).json({
            success: true,
            message: 'Password reset link sent! Check your email.'
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        next(error);
    }
};

// @desc    Reset Password
// @route   POST /api/auth/reset-password/:token
exports.resetPassword = async (req, res, next) => {
    const { token } = req.params;
    const { password } = req.body;

    try {
        const result = await db.query(
            'SELECT * FROM users WHERE reset_token = $1 AND reset_token_expires > NOW()',
            [token]
        );
        const user = result.rows[0];

        if (!user) {
            return res.status(400).json({
                success: false,
                message: smartErrors.tokenExpired
            });
        }

        // Validate new password strength
        const passwordCheck = validatePasswordStrength(password);
        if (!passwordCheck.isValid) {
            return res.status(400).json({
                success: false,
                message: smartErrors.weakPassword,
                strength: passwordCheck
            });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);

        await db.query(
            'UPDATE users SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL WHERE id = $2',
            [hashedPassword, user.id]
        );

        res.status(200).json({
            success: true,
            message: '🔐 Password updated successfully! You can now log in with your new password.'
        });
    } catch (error) {
        console.error('Reset password error:', error);
        next(error);
    }
};

// @desc    Get admin statistics
// @route   GET /api/auth/admin/stats
exports.getAdminStats = async (req, res, next) => {
    try {
        // Total users
        const totalResult = await db.query('SELECT COUNT(*) FROM users');
        const totalUsers = parseInt(totalResult.rows[0].count);

        // Users registered today
        const todayResult = await db.query(
            'SELECT COUNT(*) FROM users WHERE DATE(created_at) = CURRENT_DATE'
        );
        const dailySignups = parseInt(todayResult.rows[0].count);

        // Active users (logged in within last 7 days)
        const activeResult = await db.query(
            'SELECT COUNT(*) FROM users WHERE last_login >= NOW() - INTERVAL \'7 days\''
        );
        const activeUsers = parseInt(activeResult.rows[0].count);

        // Verified users
        const verifiedResult = await db.query(
            'SELECT COUNT(*) FROM users WHERE email_verified = TRUE'
        );
        const verifiedUsers = parseInt(verifiedResult.rows[0].count);

        // Role distribution
        const roleResult = await db.query(
            'SELECT role, COUNT(*) as count FROM users GROUP BY role ORDER BY count DESC'
        );
        const roleDistribution = roleResult.rows;

        res.json({
            success: true,
            stats: {
                totalUsers,
                dailySignups,
                activeUsers,
                verifiedUsers,
                roleDistribution,
            },
        });
    } catch (error) {
        console.error('Admin stats error:', error);
        next(error);
    }
};
