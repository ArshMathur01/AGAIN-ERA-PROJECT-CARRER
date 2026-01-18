import { auth } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Check authentication status
onAuthStateChanged(auth, (user) => {
    if (!user) {
        // User is not signed in, redirect to login
        console.log('User not authenticated, redirecting to login...');
        window.location.href = 'login.html';
    } else {
        console.log('User authenticated:', user.email);
    }
});
