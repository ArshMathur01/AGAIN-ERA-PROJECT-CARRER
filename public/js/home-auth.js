import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
    const authNavItem = document.getElementById('authNavItem');
    const heroTitle = document.getElementById('heroTitle');

    if (user) {
        // User is signed in
        authNavItem.innerHTML = `
            <div class="user-menu" style="display: flex; align-items: center; gap: 15px;">
                <a href="dashboard.html" class="btn-sm" style="border: 1px solid var(--primary-color); padding: 5px 15px; border-radius: 20px;">Dashboard</a>
                <a href="#" id="logoutBtn" class="btn-sm" style="border: 1px solid rgba(255,255,255,0.3); padding: 5px 15px; border-radius: 20px; color: var(--text-color);">Logout</a>
            </div>
        `;

        // Personalize Hero Title
        try {
            const cachedName = localStorage.getItem(`againwise_name_${user.uid}`);
            if (cachedName) {
                heroTitle.innerHTML = `Welcome back, <span class="text-gradient">${cachedName}</span>! Ready to <span class="text-gradient">Innovate</span>?`;
            }

            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            let name = user.displayName || 'Innovator';

            if (docSnap.exists()) {
                name = docSnap.data().name || name;
                localStorage.setItem(`againwise_name_${user.uid}`, name);
            }

            heroTitle.innerHTML = `Welcome back, <span class="text-gradient">${name}</span>! Ready to <span class="text-gradient">Innovate</span>?`;
        } catch (error) {
            console.error("Error fetching user name:", error);
        }

        document.getElementById('logoutBtn').addEventListener('click', async (e) => {
            e.preventDefault();
            await signOut(auth);
            window.location.reload();
        });
    } else {
        // User is signed out
        authNavItem.innerHTML = `
            <a href="auth.html" class="btn-sm"
                style="border: 1px solid var(--primary-color); padding: 5px 15px; border-radius: 20px;">Login</a>
        `;
    }
});
