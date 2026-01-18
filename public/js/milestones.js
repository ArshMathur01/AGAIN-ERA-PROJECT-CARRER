// Milestone System - Premium Galaxy Edition
let selectedCareer = null;
let userProgress = {
    streak: 0,
    lastCheckin: null,
    completedMilestones: 0,
    timeSpent: 0,
    xp: 0,
    level: 1,
    badges: [],
    activityLog: [],
    phases: {},
    activeCareer: null
};

// Badges Definition
const BADGES = [
    { id: 'streak_3', name: '3 Day Streak', icon: '🔥', xp: 100, condition: (p) => p.streak >= 3 },
    { id: 'streak_7', name: '7 Day Streak', icon: '⚡', xp: 300, condition: (p) => p.streak >= 7 },
    { id: 'streak_30', name: 'Monthly Master', icon: '👑', xp: 1000, condition: (p) => p.streak >= 30 },
    { id: 'xp_1000', name: 'Novice Explorer', icon: '🚀', xp: 0, condition: (p) => p.xp >= 1000 },
    { id: 'xp_5000', name: 'Galaxy Voyager', icon: '🌌', xp: 0, condition: (p) => p.xp >= 5000 }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadUserProgress();
    displayCareerCards();
    setupEventListeners();
    updateGamificationUI();
});

// Load user progress from localStorage
function loadUserProgress() {
    const saved = localStorage.getItem('milestoneProgress');
    if (saved) {
        const savedData = JSON.parse(saved);
        // Merge with default to handle new fields (xp, level, badges)
        userProgress = { ...userProgress, ...savedData };
        updateStreak();
    }
}

// Save user progress
function saveUserProgress() {
    localStorage.setItem('milestoneProgress', JSON.stringify(userProgress));
}

// Update streak logic
function updateStreak() {
    if (!userProgress.lastCheckin) return;

    const lastCheckin = new Date(userProgress.lastCheckin);
    const today = new Date();
    const diffDays = Math.floor((today - lastCheckin) / (1000 * 60 * 60 * 24));

    if (diffDays > 1) {
        userProgress.streak = 0; // Streak broken
    }
}

// Calculate Level based on XP
function calculateLevel(xp) {
    // Formula: Level = sqrt(XP / 100)
    return Math.max(1, Math.floor(Math.sqrt(xp / 100)));
}

// Add XP and check for level up
function addXP(amount) {
    const oldLevel = userProgress.level;
    userProgress.xp += amount;
    userProgress.level = calculateLevel(userProgress.xp);

    if (userProgress.level > oldLevel) {
        showSuccessMessage(`🎉 Level Up! You are now Level ${userProgress.level}!`);
    }

    checkBadges();
    saveUserProgress();
    updateGamificationUI();
}

// Check and award badges
function checkBadges() {
    let newBadge = false;
    BADGES.forEach(badge => {
        if (!userProgress.badges.includes(badge.id) && badge.condition(userProgress)) {
            userProgress.badges.push(badge.id);
            if (badge.xp > 0) addXP(badge.xp); // Bonus XP for badges
            showSuccessMessage(`🏆 Badge Unlocked: ${badge.name}!`);
            newBadge = true;
        }
    });
    if (newBadge) renderBadges();
}

// Update Header UI (Level, XP, Streak)
function updateGamificationUI() {
    // Level
    document.getElementById('userLevel').textContent = userProgress.level;

    // XP Bar
    const currentLevelXP = Math.pow(userProgress.level, 2) * 100;
    const nextLevelXP = Math.pow(userProgress.level + 1, 2) * 100;
    const levelProgress = userProgress.xp - currentLevelXP;
    const levelTotal = nextLevelXP - currentLevelXP;
    const percentage = Math.min(100, Math.max(0, (levelProgress / levelTotal) * 100));

    document.getElementById('currentXP').textContent = userProgress.xp;
    document.getElementById('nextLevelXP').textContent = nextLevelXP;
    document.getElementById('xpBar').style.width = `${percentage}%`;

    // Circle Progress
    const circle = document.getElementById('levelProgressCircle');
    if (circle) {
        const circumference = 2 * Math.PI * 15.9155;
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = offset;
    }

    // Streak
    document.getElementById('headerStreak').textContent = userProgress.streak;
}

// Display Career Cards
function displayCareerCards() {
    const careerGrid = document.getElementById('careerGrid');
    if (!careerGrid || typeof careerData === 'undefined') return;

    let careers = [...careerData];

    // Sort: Active career first
    if (userProgress.activeCareer) {
        careers.sort((a, b) => {
            if (a.title === userProgress.activeCareer) return -1;
            if (b.title === userProgress.activeCareer) return 1;
            return 0;
        });
    }

    const featuredCareers = careers.slice(0, 12);

    careerGrid.innerHTML = featuredCareers.map(career => {
        const isActive = career.title === userProgress.activeCareer;
        const statusClass = isActive ? 'active' : (userProgress.activeCareer ? 'waited' : '');

        return `
            <div class="career-card card-3d ${statusClass}" onclick="selectCareer('${career.title}')">
                ${isActive ? '<div class="active-tag">Current Path</div>' : ''}
                <h3>${career.title}</h3>
                <p>${career.overview.substring(0, 100)}...</p>
            </div>
        `;
    }).join('');
}

// Select Career
function selectCareer(careerTitle) {
    const career = careerData.find(c => c.title === careerTitle);
    if (!career) return;

    selectedCareer = career;
    userProgress.activeCareer = career.title;
    saveUserProgress();

    // Switch Views
    document.getElementById('careerSelection').style.display = 'none';
    document.getElementById('roadmapView').style.display = 'block';

    // Update Info
    document.getElementById('selectedCareerTitle').textContent = career.title;

    // Init Phases
    if (!userProgress.phases[career.title]) {
        userProgress.phases[career.title] = {
            beginner: { completed: false, progress: 0 },
            intermediate: { completed: false, progress: 0 },
            advanced: { completed: false, progress: 0 },
            expert: { completed: false, progress: 0 }
        };
    }

    renderGalaxyPath(career);
    renderBadges();
    updateProgressStats();
}

// Render Galaxy Path (Visual Roadmap)
function renderGalaxyPath(career) {
    const container = document.getElementById('galaxyPath');
    const phases = ['beginner', 'intermediate', 'advanced', 'expert'];
    const icons = ['🌱', '🚀', '⭐', '👑'];
    const phaseProgress = userProgress.phases[career.title];

    container.innerHTML = phases.map((phase, index) => {
        const data = phaseProgress[phase];
        const isLocked = index > 0 && !phaseProgress[phases[index - 1]].completed;
        const status = data.completed ? 'completed' : (data.progress > 0 ? 'current' : (isLocked ? 'locked' : 'pending'));

        return `
    < div class="galaxy-node ${status}" onclick = "showPhaseDetails('${phase}')" >
                <div class="node-icon">${icons[index]}</div>
                <div class="node-label">${phase.charAt(0).toUpperCase() + phase.slice(1)}</div>
            </div >
    `;
    }).join('');
}

// Render Badges
function renderBadges() {
    const container = document.getElementById('badgesGrid');
    container.innerHTML = BADGES.map(badge => {
        const unlocked = userProgress.badges.includes(badge.id);
        return `
    < div class="badge-item ${unlocked ? '' : 'locked'}" >
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${badge.name}</div>
            </div >
    `;
    }).join('');
}

// Submit Check-in
function submitCheckin() {
    const input = document.getElementById('learningInput');
    const text = input.value.trim();

    if (!text) {
        alert('Please enter what you learned!');
        return;
    }

    const today = new Date().toISOString().split('T')[0];
    const lastCheckin = userProgress.lastCheckin ? new Date(userProgress.lastCheckin).toISOString().split('T')[0] : null;

    if (lastCheckin === today) {
        alert('Already checked in today!');
        return;
    }

    // Update Streak
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (lastCheckin === yesterdayStr || !lastCheckin) {
        userProgress.streak++;
    } else {
        userProgress.streak = 1;
    }

    userProgress.lastCheckin = new Date().toISOString();
    userProgress.timeSpent++;

    // Award XP
    addXP(50);

    // Update Phase Progress (Simulated 10% progress per checkin)
    if (selectedCareer) {
        const phases = ['beginner', 'intermediate', 'advanced', 'expert'];
        const prog = userProgress.phases[selectedCareer.title];

        for (let phase of phases) {
            if (!prog[phase].completed) {
                prog[phase].progress = Math.min(100, prog[phase].progress + 10);
                if (prog[phase].progress >= 100) {
                    prog[phase].completed = true;
                    addXP(500); // Phase completion bonus
                    showSuccessMessage(`Phase Complete: ${phase} ! +500 XP`);
                }
                break;
            }
        }
    }

    saveUserProgress();
    updateGamificationUI();
    renderGalaxyPath(selectedCareer);
    updateProgressStats();

    input.value = '';
    showSuccessMessage(`🔥 Check -in logged! + 50 XP`);
}

// Update Stats
function updateProgressStats() {
    if (!selectedCareer) return;
    const prog = userProgress.phases[selectedCareer.title];
    const phases = ['beginner', 'intermediate', 'advanced', 'expert'];

    let total = 0;
    let completed = 0;
    phases.forEach(p => {
        total += prog[p].progress;
        if (prog[p].completed) completed++;
    });

    document.getElementById('completionPercent').textContent = Math.round(total / 4) + '%';
    document.getElementById('timeSpent').textContent = userProgress.timeSpent + 'h';
}

// Setup Listeners
function setupEventListeners() {
    document.getElementById('backBtn')?.addEventListener('click', () => {
        document.getElementById('careerSelection').style.display = 'block';
        document.getElementById('roadmapView').style.display = 'none';
        selectedCareer = null;
    });

    document.getElementById('submitCheckin')?.addEventListener('click', submitCheckin);

    // Search
    document.getElementById('careerSearch')?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const grid = document.getElementById('careerGrid');

        if (!query) {
            displayCareerCards();
            return;
        }

        const filtered = careerData.filter(c => c.title.toLowerCase().includes(query));
        grid.innerHTML = filtered.slice(0, 20).map(career => `
    < div class="career-card card-3d" onclick = "selectCareer('${career.title}')" >
                <h3>${career.title}</h3>
                <p>${career.overview.substring(0, 100)}...</p>
            </div >
    `).join('');
    });
}

// Helper: Show Success Message
function showSuccessMessage(msg) {
    const div = document.createElement('div');
    div.style.cssText = `
position: fixed; top: 100px; right: 20px;
background: linear - gradient(45deg, var(--primary - color), var(--secondary - color));
color: #000; padding: 15px 25px; border - radius: 12px;
font - weight: bold; z - index: 10000; animation: slideIn 0.3s ease;
`;
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

// Global export
window.selectCareer = selectCareer;
window.showPhaseDetails = (phase) => {
    alert(`Phase: ${phase.toUpperCase()} \n\n${selectedCareer.roadmap[phase]} `);
};
