/**
 * AGAIN WISE Authentication Client
 * Handles Sign In, Progressive Sign Up, Password Strength, and API Integration
 */

import { auth, db } from './firebase-config.js';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// State Management
let currentStep = 1;
let selectedRole = null;
const signupData = {
    name: '',
    email: '',
    password: '',
    role: ''
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupToggle();
    setupSignInForm();
    setupSignUpForm();
    setupPasswordStrength();
    setupRoleSelection();
    setupGoogleSignIn();
});

// Google Sign-In Handler
function setupGoogleSignIn() {
    const googleBtn = document.getElementById('googleAuthBtn');
    if (!googleBtn) return;

    googleBtn.addEventListener('click', async () => {
        clearAlerts();
        setLoading(googleBtn, true);

        const provider = new GoogleAuthProvider();

        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            // Check if user document exists in Firestore
            const userDocRef = doc(db, "users", user.uid);
            const userDoc = await getDoc(userDocRef);

            // If user doesn't exist, create their document (auto signup)
            if (!userDoc.exists()) {
                await setDoc(userDocRef, {
                    name: user.displayName || 'User',
                    email: user.email,
                    photoURL: user.photoURL || '',
                    role: 'Student', // Default role
                    createdAt: new Date().toISOString(),
                    provider: 'google'
                });
                console.log('New user created via Google Sign-In');
            }

            showAlert('Welcome to the Wise Universe!', 'success');

            // Faster redirect
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Google Sign-In Error:', error);
            let message = 'Google Sign-In failed';
            let type = 'error';

            // Detailed error handling for diagnostics
            if (error.code === 'auth/popup-closed-by-user') {
                message = 'Sign-in cancelled. Please keep the pop-up open.';
                type = 'warning';
            } else if (error.code === 'auth/popup-blocked') {
                message = 'Pop-up blocked! Please allow pop-ups for this site.';
                type = 'warning';
            } else if (error.code === 'auth/unauthorized-domain') {
                message = `Domain not authorized. Add "${window.location.hostname}" to Firebase Console > Auth > Settings > Authorized domains.`;
            } else if (error.code === 'auth/operation-not-allowed') {
                message = 'Google Sign-In is not enabled in Firebase Console. Enable it in Auth > Sign-in method.';
            } else if (error.code === 'auth/network-request-failed') {
                message = 'Network error. Please check your internet connection.';
            } else if (error.code) {
                // Show the exact error code for easier debugging
                message = `Error (${error.code}): ${error.message.split('(')[0]}`;
            } else {
                message = error.message || 'An unexpected error occurred.';
            }

            showAlert(message, type);
            setLoading(googleBtn, false);
        }
    });
}

// Toggle between Sign In and Sign Up
function setupToggle() {
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const indicator = document.querySelector('.toggle-indicator');
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');
    const authTitle = document.getElementById('authTitle');
    const authSubtitle = document.getElementById('authSubtitle');

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;

            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (mode === 'signin') {
                indicator.classList.remove('right');
                signinForm.classList.add('active');
                signupForm.classList.remove('active');
                authTitle.textContent = 'Welcome Back to Again Wise Leader';
                authSubtitle.textContent = 'Continue your AI journey';
            } else {
                indicator.classList.add('right');
                signupForm.classList.add('active');
                signinForm.classList.remove('active');
                authTitle.textContent = 'Enter the Again Wise Leader';
                authSubtitle.textContent = 'Build, learn, and innovate with AI';
                resetSignupForm();
            }

            clearAlerts();
        });
    });
}

// Sign In Form Handler
function setupSignInForm() {
    const form = document.getElementById('signinForm');
    const submitBtn = document.getElementById('signinBtn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearAlerts();

        const email = document.getElementById('signin-email').value.trim();
        const password = document.getElementById('signin-password').value;

        if (!email || !password) {
            showAlert('Please fill in all fields', 'error');
            return;
        }

        setLoading(submitBtn, true);

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Store user info in localStorage for quick access (optional, Firebase handles session)
            localStorage.setItem('againwise_user', JSON.stringify({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName
            }));

            showAlert('Login successful!', 'success');

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } catch (error) {
            console.error('Login error:', error);
            let message = 'Login failed';
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                message = 'Invalid email or password';
            } else if (error.code === 'auth/invalid-credential') {
                message = 'Invalid credentials';
            }
            showAlert(message, 'error');
        } finally {
            setLoading(submitBtn, false);
        }
    });
}

// Sign Up Form Handler
function setupSignUpForm() {
    const form = document.getElementById('signupForm');
    const submitBtn = document.getElementById('signupBtn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearAlerts();

        if (!selectedRole) {
            showAlert('Please select your role', 'warning');
            return;
        }

        // Collect all data
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const role = selectedRole;

        setLoading(submitBtn, true);

        try {
            // 1. Create User in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Update Profile with Name
            await updateProfile(user, {
                displayName: name
            });

            // 3. Save additional data to Firestore
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                role: role,
                createdAt: new Date().toISOString()
            });

            showAlert('Account created successfully!', 'success');

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        } catch (error) {
            console.error('Signup error:', error);
            let message = 'Signup failed';
            if (error.code === 'auth/email-already-in-use') {
                message = 'Email already in use';
            } else if (error.code === 'auth/weak-password') {
                message = 'Password is too weak';
            }
            showAlert(message, 'error');
        } finally {
            setLoading(submitBtn, false);
        }
    });
}

// Progressive Step Navigation
// Attach to window for HTML access
window.nextStep = nextStep;
window.prevStep = prevStep;
window.togglePassword = togglePassword;

function nextStep(step) {
    clearAlerts();

    // Validate current step before proceeding
    if (step === 2) {
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();

        if (!name || !email) {
            showAlert('Please fill in all fields', 'warning');
            return;
        }

        if (!isValidEmail(email)) {
            showAlert('Please enter a valid email address', 'warning');
            return;
        }
    }

    if (step === 3) {
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-password-confirm').value;

        if (!password || !confirmPassword) {
            showAlert('Please fill in all fields', 'warning');
            return;
        }

        if (password !== confirmPassword) {
            showAlert('Passwords do not match', 'error');
            return;
        }

        if (password.length < 6) {
            showAlert('Password must be at least 6 characters long', 'warning');
            return;
        }
    }

    // Hide all steps
    document.querySelectorAll('.signup-step').forEach(s => s.classList.remove('active'));

    // Show target step
    const targetStep = document.querySelector(`[data-step="${step}"]`);
    if (targetStep) {
        targetStep.classList.add('active');
        currentStep = step;
        updateProgressIndicator();
    }
}

function prevStep(step) {
    clearAlerts();
    document.querySelectorAll('.signup-step').forEach(s => s.classList.remove('active'));

    const targetStep = document.querySelector(`[data-step="${step}"]`);
    if (targetStep) {
        targetStep.classList.add('active');
        currentStep = step;
        updateProgressIndicator();
    }
}

function updateProgressIndicator() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const progressLabel = document.getElementById('progressLabel');

    const labels = {
        1: 'Basic Info',
        2: 'Security',
        3: 'Your Role'
    };

    // Update progress ring
    const circumference = 2 * Math.PI * 26; // radius = 26
    const progress = (currentStep / 3) * circumference;
    const offset = circumference - progress;

    progressBar.style.strokeDashoffset = offset;
    progressText.textContent = `${currentStep}/3`;
    progressLabel.textContent = labels[currentStep];
}

// Password Strength Meter
function setupPasswordStrength() {
    const passwordInput = document.getElementById('signup-password');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');

    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        const strength = calculatePasswordStrength(password);

        // Update strength bar
        strengthFill.style.width = `${strength.score}%`;
        strengthFill.style.background = strength.color;
        strengthText.textContent = strength.message;
        strengthText.style.color = strength.color;
    });
}

function calculatePasswordStrength(password) {
    if (!password) {
        return { score: 0, message: 'Enter a password', color: '#666' };
    }

    let score = 0;

    // Length
    if (password.length >= 8) score += 25;
    if (password.length >= 12) score += 10;

    // Lowercase
    if (/[a-z]/.test(password)) score += 15;

    // Uppercase
    if (/[A-Z]/.test(password)) score += 15;

    // Numbers
    if (/\d/.test(password)) score += 15;

    // Special characters
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score += 15;

    // No repeating characters
    if (!/(.)\1{2,}/.test(password)) score += 5;

    // Determine level
    let message, color;
    if (score < 30) {
        message = '⚠️ Weak password';
        color = '#ff4d4d';
    } else if (score < 60) {
        message = '⚡ Medium strength';
        color = '#ffa500';
    } else if (score < 85) {
        message = '✅ Strong password';
        color = '#00f3ff';
    } else {
        message = '🔥 Excellent!';
        color = '#bc13fe';
    }

    return { score, message, color };
}

// Role Selection
function setupRoleSelection() {
    const roleCards = document.querySelectorAll('.role-card');
    const roleInput = document.getElementById('signup-role');

    roleCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selection from all cards
            roleCards.forEach(c => c.classList.remove('selected'));

            // Select clicked card
            card.classList.add('selected');
            selectedRole = card.dataset.role;
            roleInput.value = selectedRole;

            // Add pulse animation
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = 'pulse 0.4s ease';
            }, 10);
        });
    });
}

// Password Toggle Visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle i');

    if (input.type === 'password') {
        input.type = 'text';
        button.classList.remove('fa-eye');
        button.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        button.classList.remove('fa-eye-slash');
        button.classList.add('fa-eye');
    }
}

// Alert System
function showAlert(message, type = 'info') {
    const container = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;

    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️';
    alert.innerHTML = `<i>${icon}</i><span>${message}</span>`;

    container.appendChild(alert);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
    }, 5000);
}

function clearAlerts() {
    const container = document.getElementById('alertContainer');
    container.innerHTML = '';
}

// Loading State
function setLoading(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<div class="loading-spinner"></div>';
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || 'Submit';
    }
}

// Utilities
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function resetSignupForm() {
    currentStep = 1;
    selectedRole = null;
    document.querySelectorAll('.signup-step').forEach(s => s.classList.remove('active'));
    document.querySelector('[data-step="1"]').classList.add('active');
    document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
    document.getElementById('signup-name').value = '';
    document.getElementById('signup-email').value = '';
    document.getElementById('signup-password').value = '';
    document.getElementById('signup-password-confirm').value = '';
    document.getElementById('signup-role').value = '';
    updateProgressIndicator();
}

// Add pulse animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);

// Add SVG gradient for progress ring
window.addEventListener('DOMContentLoaded', () => {
    const svg = document.querySelector('.progress-ring svg');
    if (svg) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'gradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');

        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('style', 'stop-color:#00f3ff;stop-opacity:1');

        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('style', 'stop-color:#bc13fe;stop-opacity:1');

        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);
    }
});
