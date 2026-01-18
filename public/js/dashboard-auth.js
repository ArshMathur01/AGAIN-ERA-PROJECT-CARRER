import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Check auth on load
onAuthStateChanged(auth, async (user) => {
    if (user) {
        // User is signed in
        const userNameEl = document.getElementById('userName');

        // Try to get name from cache first
        const cachedName = localStorage.getItem(`againwise_name_${user.uid}`);
        if (cachedName && userNameEl) {
            userNameEl.textContent = cachedName;
        }

        // Try to get name from Firestore for more data
        try {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const userData = docSnap.data();
                const name = userData.name || user.displayName || 'User';
                if (userNameEl) userNameEl.textContent = name;
                localStorage.setItem(`againwise_name_${user.uid}`, name);
            } else {
                if (userNameEl) userNameEl.textContent = user.displayName || 'User';
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
            if (userNameEl) userNameEl.textContent = user.displayName || 'User';
        }
    } else {
        // User is signed out
        window.location.href = 'login.html';
    }
});

// Logout handler
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            await signOut(auth);
            window.location.href = 'login.html';
        } catch (error) {
            console.error('Logout failed', error);
        }
    });
}
