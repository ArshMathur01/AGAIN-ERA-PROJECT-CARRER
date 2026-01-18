document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('skillForm');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const resultsContainer = document.getElementById('resultsContainer');
    const formContainer = document.getElementById('skillFormContainer');
    const resetBtnContainer = document.getElementById('resetBtnContainer');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Show loading
            loadingOverlay.style.display = 'flex';
            formContainer.style.display = 'none';

            // Gather data
            const formData = {
                status: document.getElementById('status').value,
                interests: document.getElementById('interests').value.toLowerCase(),
                activities: Array.from(document.querySelectorAll('input[name="activities"]:checked')).map(cb => cb.value),
                learningStyle: document.getElementById('learningStyle').value,
                environment: document.getElementById('environment').value,
                solvingStyle: document.getElementById('solvingStyle').value,
                teamPref: document.getElementById('teamPref').value,
                motivation: document.getElementById('motivation').value
            };

            // Simulate AI Processing delay
            setTimeout(() => {
                const analysis = analyzeProfile(formData);
                displayResults(analysis);
                loadingOverlay.style.display = 'none';
                resultsContainer.style.display = 'block';
                resetBtnContainer.style.display = 'block';

                // Scroll to top of results
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 2500);
        });
    }
});

function analyzeProfile(data) {
    // Advanced Weighted Scoring Algorithm
    let scores = {
        analytical: 0,
        creative: 0,
        technical: 0,
        leadership: 0,
        entrepreneurial: 0,
        research: 0,
        operational: 0,
        social: 0
    };

    // 1. Analyze Interests (Keywords)
    const interestMap = {
        analytical: ['math', 'logic', 'puzzle', 'strategy', 'finance', 'economics', 'physics'],
        creative: ['art', 'design', 'music', 'writing', 'story', 'film', 'color'],
        technical: ['code', 'computer', 'tech', 'ai', 'robot', 'build', 'engineer'],
        leadership: ['manage', 'lead', 'people', 'team', 'public', 'speak'],
        entrepreneurial: ['business', 'startup', 'money', 'idea', 'market', 'sales'],
        research: ['science', 'biology', 'history', 'study', 'read', 'learn'],
        social: ['help', 'teach', 'care', 'health', 'community']
    };

    for (const [category, keywords] of Object.entries(interestMap)) {
        keywords.forEach(kw => {
            if (data.interests.includes(kw)) scores[category] += 2;
        });
    }

    // 2. Analyze Activities
    data.activities.forEach(act => {
        if (act === 'solving_puzzles') { scores.analytical += 3; scores.research += 1; }
        if (act === 'analyzing_data') { scores.analytical += 3; scores.technical += 1; }
        if (act === 'creating_art') { scores.creative += 3; }
        if (act === 'writing') { scores.creative += 2; scores.social += 1; }
        if (act === 'building_things') { scores.technical += 3; scores.operational += 1; }
        if (act === 'coding') { scores.technical += 3; scores.analytical += 1; }
        if (act === 'leading_teams') { scores.leadership += 3; scores.entrepreneurial += 2; }
        if (act === 'helping_people') { scores.social += 3; scores.leadership += 1; }
    });

    // 3. Analyze Environment
    if (data.environment === 'remote') { scores.technical += 1; scores.creative += 1; scores.entrepreneurial += 1; }
    if (data.environment === 'office') { scores.leadership += 1; scores.operational += 2; }
    if (data.environment === 'hybrid') { scores.analytical += 1; scores.social += 1; }
    if (data.environment === 'field') { scores.operational += 2; scores.social += 1; }

    // 4. Analyze Solving Style
    if (data.solvingStyle === 'logical') { scores.analytical += 2; scores.technical += 1; }
    if (data.solvingStyle === 'intuitive') { scores.creative += 2; scores.entrepreneurial += 1; }
    if (data.solvingStyle === 'experimental') { scores.research += 2; scores.technical += 1; }
    if (data.solvingStyle === 'collaborative') { scores.leadership += 2; scores.social += 2; }

    // 5. Analyze Motivation
    if (data.motivation === 'innovation') { scores.entrepreneurial += 2; scores.creative += 1; }
    if (data.motivation === 'money') { scores.entrepreneurial += 2; scores.leadership += 1; }
    if (data.motivation === 'impact') { scores.social += 2; scores.leadership += 1; }
    if (data.motivation === 'mastery') { scores.technical += 2; scores.research += 2; }

    // Determine Core Skill (Top 2)
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primaryType = sortedScores[0][0];
    const secondaryType = sortedScores[1][0];

    // Generate Content based on Primary Type (with secondary flavor)
    return generateContent(primaryType, secondaryType, data);
}

function generateContent(primary, secondary, data) {
    const profiles = {
        'analytical': {
            title: 'Strategic Analyst',
            desc: 'You possess a razor-sharp mind for logic, data, and patterns. You see the world as a puzzle to be solved and thrive in environments where accuracy and strategy are paramount.',
            skills: ['Data Analysis', 'Strategic Planning', 'Critical Thinking', 'Financial Modeling', 'Risk Assessment'],
            careers: ['Data Scientist', 'Financial Analyst', 'Strategy Consultant', 'Economist', 'Cybersecurity Analyst']
        },
        'creative': {
            title: 'Visionary Creator',
            desc: 'You are the source of new ideas. Whether visual, written, or conceptual, your ability to imagine what doesn\'t exist yet is your superpower.',
            skills: ['Visual Design', 'Storytelling', 'UX/UI Design', 'Content Strategy', 'Brand Identity'],
            careers: ['Product Designer', 'Creative Director', 'UX Researcher', 'Content Creator', 'Game Designer']
        },
        'technical': {
            title: 'Master Builder',
            desc: 'You speak the language of machines and systems. You love to build, fix, and optimize. "How it works" is just as important to you as "what it does".',
            skills: ['Software Engineering', 'System Architecture', 'Cloud Computing', 'Automation', 'Technical Troubleshooting'],
            careers: ['Full Stack Developer', 'DevOps Engineer', 'Robotics Engineer', 'Cloud Architect', 'AI Engineer']
        },
        'leadership': {
            title: 'Executive Leader',
            desc: 'You are a natural commander. You understand people, dynamics, and how to steer a ship. You excel at making decisions and rallying others toward a goal.',
            skills: ['Team Management', 'Public Speaking', 'Conflict Resolution', 'Project Management', 'Negotiation'],
            careers: ['Product Manager', 'Project Manager', 'Operations Director', 'HR Executive', 'Sales Director']
        },
        'entrepreneurial': {
            title: 'Growth Innovator',
            desc: 'You see opportunities where others see risk. You are driven by growth, innovation, and the thrill of building something from nothing.',
            skills: ['Business Strategy', 'Sales & Marketing', 'Product Market Fit', 'Networking', 'Financial Acumen'],
            careers: ['Startup Founder', 'Venture Capitalist', 'Growth Hacker', 'Business Development Manager', 'Product Owner']
        },
        'research': {
            title: 'Deep Researcher',
            desc: 'You are a seeker of truth. You are not satisfied with surface-level answers. You dive deep into subjects to master them completely.',
            skills: ['Academic Research', 'Technical Writing', 'Data Interpretation', 'Experimentation', 'Information Synthesis'],
            careers: ['Research Scientist', 'Professor', 'R&D Specialist', 'Policy Analyst', 'Medical Researcher']
        },
        'operational': {
            title: 'Systems Operator',
            desc: 'You are the backbone of execution. You ensure things run smoothly, efficiently, and on time. Chaos is your enemy; order is your weapon.',
            skills: ['Logistics', 'Process Optimization', 'Quality Assurance', 'Resource Management', 'Scheduling'],
            careers: ['Operations Manager', 'Supply Chain Analyst', 'Quality Assurance Engineer', 'Event Coordinator', 'Logistics Manager']
        },
        'social': {
            title: 'Social Catalyst',
            desc: 'You are the glue that holds communities together. Your empathy and understanding of human needs make you impactful in any people-centric role.',
            skills: ['Counseling', 'Community Management', 'Teaching', 'Healthcare', 'Social Media Management'],
            careers: ['Psychologist', 'Community Manager', 'Teacher/Educator', 'Healthcare Professional', 'Social Worker']
        }
    };

    const primaryProfile = profiles[primary];
    const secondaryProfile = profiles[secondary];

    // Merge skills and careers for richness
    const topSkills = [...primaryProfile.skills.slice(0, 4), ...secondaryProfile.skills.slice(0, 3)];
    const topCareers = [...primaryProfile.careers.slice(0, 3), ...secondaryProfile.careers.slice(0, 2)];

    return {
        coreType: primaryProfile.title,
        coreDesc: primaryProfile.desc + ` You also show strong traits of a <strong>${secondaryProfile.title}</strong>, giving you a unique edge.`,
        topSkills: topSkills,
        careers: topCareers,
        matrix: {
            high: [primary, secondary, 'Learning'],
            med: ['Adaptability', 'Focus', 'Drive'],
            low: ['Stagnation', 'Confusion'] // Placeholder for now
        },
        learningStyle: data.learningStyle.charAt(0).toUpperCase() + data.learningStyle.slice(1),
        learningAdvice: getLearningAdvice(data.learningStyle)
    };
}

function getLearningAdvice(style) {
    const advice = {
        'visual': 'Focus on video tutorials, diagrams, and infographics. Use color-coding in your notes and mind maps to organize information.',
        'practical': 'Learn by doing. Build projects, experiment with code/tools immediately, and don\'t get stuck in theory. "Tutorial hell" is your enemy.',
        'reading': 'Read documentation, books, and in-depth articles. Write summaries of what you learn to reinforce the concepts.',
        'auditory': 'Listen to podcasts, join discussion groups, and try teaching concepts out loud to yourself or others.'
    };
    return advice[style];
}

function displayResults(data) {
    const html = `
        <div class="result-card">
            <div class="result-header">
                <i class="fa-solid fa-fingerprint"></i>
                <div>
                    <small style="color: var(--primary-color); text-transform: uppercase; letter-spacing: 1px;">Core Skill Type</small>
                    <h3>${data.coreType}</h3>
                </div>
            </div>
            <p>${data.coreDesc}</p>
        </div>

        <div class="result-card">
            <div class="result-header">
                <i class="fa-solid fa-star"></i>
                <h3>Top 7 Natural Skills</h3>
            </div>
            <ul class="skill-list">
                ${data.topSkills.map(skill => `<li class="skill-item"><h4>${skill}</h4></li>`).join('')}
            </ul>
        </div>

        <div class="result-card">
            <div class="result-header">
                <i class="fa-solid fa-table-cells"></i>
                <h3>Skill Matrix</h3>
            </div>
            <div class="skill-matrix">
                <div class="matrix-col high-match">
                    <h4>Natural (High)</h4>
                    <ul>${data.matrix.high.map(s => `<li>• ${s}</li>`).join('')}</ul>
                </div>
                <div class="matrix-col med-match">
                    <h4>Developable (Med)</h4>
                    <ul>${data.matrix.med.map(s => `<li>• ${s}</li>`).join('')}</ul>
                </div>
                <div class="matrix-col low-match">
                    <h4>Avoid (Low)</h4>
                    <ul>${data.matrix.low.map(s => `<li>• ${s}</li>`).join('')}</ul>
                </div>
            </div>
        </div>

        <div class="result-card">
            <div class="result-header">
                <i class="fa-solid fa-graduation-cap"></i>
                <h3>Learning Style: ${data.learningStyle}</h3>
            </div>
            <p>${data.learningAdvice}</p>
        </div>

        <div class="result-card">
            <div class="result-header">
                <i class="fa-solid fa-briefcase"></i>
                <h3>Recommended Career Paths</h3>
            </div>
            <ul class="skill-list">
                ${data.careers.map(c => `<li class="skill-item"><h4>${c}</h4><a href="#" style="font-size: 0.8rem; color: var(--text-color); text-decoration: underline;">View Roadmap</a></li>`).join('')}
            </ul>
        </div>
    `;

    document.getElementById('resultsContainer').innerHTML = html;
}
