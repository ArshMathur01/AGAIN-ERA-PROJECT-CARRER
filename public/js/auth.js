import { auth, db } from './firebase-config.js';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    onAuthStateChanged,
    signOut,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Helper to show error
const showError = (msg) => {
    const el = document.getElementById('errorMsg');
    if (el) {
        el.textContent = msg;
        el.style.display = 'block';
    }
};

// Helper to show success
const showSuccess = (msg) => {
    const el = document.getElementById('successMsg');
    if (el) {
        el.textContent = msg;
        el.style.display = 'block';
    }
};

// Google Sign-In Handler (works for both login and signup)
const handleGoogleSignIn = async (e) => {
    const btn = e.currentTarget;
    const originalContent = btn.innerHTML;

    // Immediate visual feedback
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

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
                createdAt: new Date().toISOString(),
                provider: 'google'
            });
            console.log('New user created via Google Sign-In');
        }

        // Immediate redirect for efficiency
        window.location.href = 'index.html';
    } catch (err) {
        console.error('Google Sign-In Error:', err);
        btn.disabled = false;
        btn.innerHTML = originalContent;

        let errorMessage = 'Google Sign-In failed';

        // Detailed error reporting for diagnostics
        if (err.code === 'auth/popup-closed-by-user') {
            errorMessage = 'Sign-in cancelled. Please keep the pop-up open.';
        } else if (err.code === 'auth/popup-blocked') {
            errorMessage = 'Pop-up blocked! Please allow pop-ups for this site.';
        } else if (err.code === 'auth/unauthorized-domain') {
            errorMessage = `Domain not authorized. Add "${window.location.hostname}" to Firebase Console > Auth > Settings > Authorized domains.`;
        } else if (err.code === 'auth/operation-not-allowed') {
            errorMessage = 'Google Sign-In is not enabled in Firebase Console. Enable it in Auth > Sign-in method.';
        } else if (err.code === 'auth/network-request-failed') {
            errorMessage = 'Network error. Please check your internet connection.';
        } else if (err.code === 'auth/internal-error') {
            errorMessage = 'Internal Firebase error. Try again.';
        } else if (err.code) {
            // Show the exact error code for easier debugging
            errorMessage = `Error (${err.code}): ${err.message.split('(')[0]}`;
        } else {
            errorMessage = err.message || 'An unexpected error occurred.';
        }

        showError(errorMessage);
    }
};

// Signup
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                createdAt: new Date().toISOString()
            });

            window.location.href = 'index.html';
        } catch (err) {
            console.error(err);
            showError(err.message || 'Signup failed');
        }
    });
}

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.href = 'index.html';
        } catch (err) {
            console.error(err);
            showError('Invalid email or password');
        }
    });
}

// Forgot Password
const forgotForm = document.getElementById('forgotForm');
if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;

        try {
            await sendPasswordResetEmail(auth, email);
            showSuccess('Check your email inbox or spam folder');
        } catch (err) {
            showError(err.message || 'Failed to send email');
        }
    });
}

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            await signOut(auth);
            window.location.href = 'login.html';
        } catch (err) {
            console.error('Logout failed', err);
        }
    });
}

// Check Auth (for protected pages)
async function checkAuth() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            const userNameEl = document.getElementById('userName');
            if (userNameEl) userNameEl.textContent = user.displayName || 'User';
        } else {
            window.location.href = 'login.html';
        }
    });
}

// Google Sign-In Buttons
const googleLoginBtn = document.getElementById('googleLoginBtn');
const googleSignupBtn = document.getElementById('googleSignupBtn');

if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', handleGoogleSignIn);
}

if (googleSignupBtn) {
    googleSignupBtn.addEventListener('click', handleGoogleSignIn);
}

// Attach to window
window.checkAuth = checkAuth;
