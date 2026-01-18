const express = require('express');
const { check } = require('express-validator');
const {
    signup,
    login,
    logout,
    getMe,
    forgotPassword,
    resetPassword,
    verifyEmail,
    resendVerification,
    getAdminStats,
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Signup with role field
router.post(
    '/signup',
    [
        check('name', 'Name is required').not().isEmpty(),
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
        check('role', 'Role is required').optional().isIn(['Student', 'Researcher', 'Developer', 'Founder']),
    ],
    validate,
    signup
);

// Login
router.post(
    '/login',
    [
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Password is required').exists(),
    ],
    validate,
    login
);

// Email verification
router.get('/verify-email/:token', verifyEmail);
router.post('/resend-verification', protect, resendVerification);

// Password management
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

// User routes
router.post('/logout', logout);
router.get('/me', protect, getMe);

// Validate JWT token
router.get('/validate-token', protect, (req, res) => {
    res.json({ valid: true, user: req.user });
});

// Admin routes
router.get('/admin/stats', protect, authorize('admin'), getAdminStats);

module.exports = router;

