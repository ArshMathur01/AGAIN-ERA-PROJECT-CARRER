/**
 * Password Strength Validator for AGAIN WISE
 * Returns strength score and provides validation feedback
 */

/**
 * Calculate password strength score
 * @param {string} password - Password to validate
 * @returns {object} - Strength analysis with score, level, and feedback
 */
const validatePasswordStrength = (password) => {
    if (!password) {
        return {
            score: 0,
            level: 'empty',
            message: 'Password is required',
            isValid: false,
        };
    }

    let score = 0;
    const feedback = [];

    // Length check
    if (password.length >= 8) {
        score += 20;
    } else {
        feedback.push('At least 8 characters needed');
    }

    if (password.length >= 12) {
        score += 10;
    }

    // Lowercase letters
    if (/[a-z]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Include lowercase letters');
    }

    // Uppercase letters
    if (/[A-Z]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Include uppercase letters');
    }

    // Numbers
    if (/\d/.test(password)) {
        score += 15;
    } else {
        feedback.push('Include numbers');
    }

    // Special characters
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Include special characters (!@#$%^&*)');
    }

    // No repeating characters
    if (!/(.)\1{2,}/.test(password)) {
        score += 10;
    } else {
        feedback.push('Avoid repeating characters');
    }

    // Determine strength level
    let level, message, color;
    if (score < 30) {
        level = 'weak';
        message = '⚠️ Weak password';
        color = '#ff4d4d';
    } else if (score < 60) {
        level = 'medium';
        message = '⚡ Medium strength';
        color = '#ffa500';
    } else if (score < 85) {
        level = 'strong';
        message = '✅ Strong password';
        color = '#00f3ff';
    } else {
        level = 'excellent';
        message = '🔥 Excellent password!';
        color = '#bc13fe';
    }

    return {
        score,
        level,
        message,
        color,
        feedback: feedback.length > 0 ? feedback : ['Great password!'],
        isValid: score >= 50, // Require at least medium strength
    };
};

/**
 * Validate password meets minimum requirements
 * @param {string} password - Password to validate
 * @returns {object} - Validation result
 */
const validatePassword = (password) => {
    const minLength = 6;

    if (!password || password.length < minLength) {
        return {
            isValid: false,
            message: `Password must be at least ${minLength} characters long`,
        };
    }

    // Check for at least one letter and one number
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);

    if (!hasLetter || !hasNumber) {
        return {
            isValid: false,
            message: 'Password must contain both letters and numbers',
        };
    }

    return {
        isValid: true,
        message: 'Password meets requirements',
    };
};

/**
 * Compare password with confirmation
 * @param {string} password - Original password
 * @param {string} confirmPassword - Confirmation password
 * @returns {object} - Match result
 */
const comparePasswords = (password, confirmPassword) => {
    if (password !== confirmPassword) {
        return {
            isValid: false,
            message: 'Passwords do not match',
        };
    }

    return {
        isValid: true,
        message: 'Passwords match',
    };
};

module.exports = {
    validatePasswordStrength,
    validatePassword,
    comparePasswords,
};
