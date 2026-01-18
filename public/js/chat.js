const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');

const API_URL = 'http://localhost:5000/api/chat';
const SESSION_ID = 'session-' + Math.random().toString(36).substring(7);

// Initialize Chat
document.addEventListener('DOMContentLoaded', () => {
    // Show initial welcome message locally with Lyzr Career Agent Persona
    setTimeout(() => {
        const welcomeMsg = `
            <strong>Namaste! 👋 Main hoon Again Era Bot, aapka Career Specialist.</strong> 🤖<br><br>
            Tension mat lo, hum milkar aapke future ka sahi raasta nikalenge. I'm powered by <span style="color: var(--primary-color); font-weight: 700;">1 Billion+ data points</span> to give you the best advice!<br><br>
            <strong>Sabse pehle batao, exactly kya achieve karna chahte ho?</strong> (e.g., Job, Higher Studies, Startup, or switching fields?)
        `;
        addMessage(welcomeMsg, 'bot');
    }, 100);
});

// Function to add a message to the chat
function addMessage(text, sender, source = null) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);

    // Create avatar
    const avatar = document.createElement('div');
    avatar.classList.add('message-avatar');
    avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
    messageDiv.appendChild(avatar);

    // Create message content wrapper
    const contentWrapper = document.createElement('div');
    contentWrapper.style.flex = '1';

    // Set content (allow HTML for bot, text for user to prevent XSS)
    if (sender === 'bot') {
        contentWrapper.innerHTML = text;

        // Add source badge if available
        if (source) {
            const sourceBadge = document.createElement('div');
            sourceBadge.style.cssText = 'font-size: 0.7rem; margin-top: 8px; opacity: 0.6;';

            const sourceIcons = {
                'lyzr': '🌐 Lyzr AI',
                'webllm': '💻 Local AI',
                'bytez': '⚡ Bytez AI',
                'ollama': '🖥️ Ollama',
                'knowledge': '📚 Knowledge Base',
                'fallback': '📖 Offline Mode',
                'error': '⚠️ Fallback'
            };

            sourceBadge.innerHTML = `<em>${sourceIcons[source] || '🤖 AI'}</em>`;
            contentWrapper.appendChild(sourceBadge);
        }
    } else {
        const textNode = document.createTextNode(text);
        contentWrapper.appendChild(textNode);
    }

    messageDiv.appendChild(contentWrapper);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
}

// Function to send message to backend
let conversationHistory = [];

async function sendMessage(messageText = null) {
    const message = messageText || userInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    userInput.value = '';

    // Add to conversation history
    conversationHistory.push({
        role: 'user',
        content: message
    });

    // Keep only last 10 messages for context
    if (conversationHistory.length > 10) {
        conversationHistory = conversationHistory.slice(-10);
    }

    // Show typing indicator
    typingIndicator.style.display = 'flex';
    userInput.disabled = true;
    sendBtn.disabled = true;

    try {
        // Use AI Router to get response
        const response = await aiRouter.getResponse(message, conversationHistory);

        // Hide typing indicator
        typingIndicator.style.display = 'none';
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();

        // Add AI response
        if (response && response.formatted) {
            addMessage(response.formatted, 'bot', response.source);

            // Add to conversation history
            conversationHistory.push({
                role: 'assistant',
                content: response.text
            });
        } else {
            addMessage(getLocalResponse(message), 'bot', 'fallback');
        }

    } catch (error) {
        console.error('Error:', error);

        // Hide typing indicator
        typingIndicator.style.display = 'none';
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();

        // Fallback to knowledge base
        addMessage(getLocalResponse(message), 'bot', 'error');
    }
}

// Local Fallback Logic & Knowledge Base
function getLocalResponse(message) {
    const query = message.toLowerCase().trim();

    // 1. Knowledge Base for Common Questions
    const knowledgeBase = [
        {
            keywords: ['how to start', 'get started', 'where to begin', 'starting'],
            response: `
                <strong>Starting your journey? I'm here to guide you every step of the way!</strong><br><br>
                Here's how to begin:<br>
                1. <strong>Discover your interests:</strong> What excites you? Tech, creativity, business, or something else?<br>
                2. <strong>Explore career paths:</strong> Use my "Find Career" tool to see what matches your passion.<br>
                3. <strong>Learn the fundamentals:</strong> Start with free resources like freeCodeCamp, Coursera, or Khan Academy.<br>
                4. <strong>Build real projects:</strong> Hands-on experience is the best teacher!<br>
                5. <strong>Connect with others:</strong> Join communities and learn from peers.<br><br>
                <em>Tell me more about what you're interested in, and I'll create a personalized plan for you!</em>
            `
        },
        {
            keywords: ['resume', 'cv', 'portfolio', 'job application'],
            response: `
                <strong>Your resume and portfolio are your digital first impressions!</strong><br><br>
                <strong>Quick Tips:</strong><br>
                - <strong>Keep it concise:</strong> 1 page is usually enough for beginners.<br>
                - <strong>Focus on impact:</strong> Use numbers (e.g., "Improved speed by 20%").<br>
                - <strong>Show, don't just tell:</strong> Link to your GitHub or Behance portfolio.<br>
                - <strong>Tailor it:</strong> Match your skills to the job description.<br><br>
                <em>Need help with a specific section of your resume?</em>
            `
        },
        {
            keywords: ['freelance', 'freelancing', 'upwork', 'fiverr', 'remote work'],
            response: `
                <strong>Freelancing is a great way to gain experience and earn!</strong><br><br>
                <strong>How to begin:</strong><br>
                1. <strong>Master a skill:</strong> Be really good at one thing (e.g., Logo Design, Web Dev).<br>
                2. <strong>Build a portfolio:</strong> Even if they are personal projects.<br>
                3. <strong>Start small:</strong> Use platforms like Fiverr or Upwork for your first few gigs.<br>
                4. <strong>Network:</strong> LinkedIn is your best friend for finding high-paying clients.<br><br>
                <em>What skill would you like to freelance with?</em>
            `
        },
        {
            keywords: ['salary', 'money', 'pay', 'earn', 'income'],
            response: `
                <strong>Career choices often involve financial goals!</strong><br><br>
                High-paying fields right now include:<br>
                - <strong>AI & Machine Learning:</strong> ₹12L - ₹50L+<br>
                - <strong>Full Stack Development:</strong> ₹6L - ₹35L+<br>
                - <strong>Investment Banking:</strong> ₹15L - ₹1Cr+<br>
                - <strong>Cybersecurity:</strong> ₹8L - ₹40L+<br><br>
                <em>Which of these sounds most exciting to you?</em>
            `
        }
    ];

    // Check Knowledge Base
    for (const entry of knowledgeBase) {
        if (entry.keywords.some(k => query.includes(k))) {
            return entry.response;
        }
    }

    // 2. Search in careerData with enhanced matching
    if (typeof careerData !== 'undefined') {
        // Try exact title match first
        let match = careerData.find(c => query === c.title.toLowerCase());

        // Try keyword match
        if (!match) {
            match = careerData.find(c =>
                query.includes(c.title.toLowerCase()) ||
                (c.category && query.includes(c.category.toLowerCase())) ||
                (c.skills && c.skills.some(s => query.includes(s.toLowerCase())))
            );
        }

        if (match) {
            return `
                <strong>I have some great insights for you on ${match.title}!</strong><br><br>
                <strong>Overview:</strong> ${match.overview}<br><br>
                <strong>Why it matters:</strong> ${match.importance || 'This is a high-growth field with many opportunities.'}<br><br>
                <strong>Key Skills to Master:</strong><br>
                <ul>${match.skills.map(s => `<li>${s}</li>`).join('')}</ul>
                <strong>Your Success Roadmap:</strong><br>
                <ul>
                    <li><strong>Beginner:</strong> ${match.roadmap.beginner}</li>
                    <li><strong>Intermediate:</strong> ${match.roadmap.intermediate}</li>
                    <li><strong>Advanced:</strong> ${match.roadmap.advanced}</li>
                    ${match.roadmap.expert ? `<li><strong>Expert:</strong> ${match.roadmap.expert}</li>` : ''}
                </ul>
                <strong>Salary Potential:</strong><br>
                - India: ${match.salary.india}<br>
                - Global: ${match.salary.global}<br><br>
                <strong>Top Resources:</strong><br>
                <ul>${match.resources ? match.resources.map(r => `<li><a href="${r.url}" target="_blank">${r.name}</a></li>`).join('') : '<li>Check our Resource Library!</li>'}</ul>
                <br>
                <em>What else would you like to know about this path?</em>
            `;
        }
    }

    // 3. Handle Greetings
    const greetings = ['hi', 'hello', 'hey', 'namaste', 'aslam', 'yo', 'sup'];
    if (greetings.some(g => query === g || query.startsWith(g + ' '))) {
        if (query === 'hi') return 'Hello';

        return `
            <strong>Hello! I'm Again Era Bot, powered by 1 Billion+ data points! 🚀</strong><br><br>
            Main aapka Career Specialist hoon. Bataiye, aaj hum kis topic par baat karein? 
            <br><br>
            I can help with:
            <ul>
                <li>🎯 Career Paths</li>
                <li>📚 Skills & Study</li>
                <li>💼 Freelancing</li>
                <li>📝 Resume & Portfolio</li>
            </ul>
            <em>Kya achieve karna chahte ho?</em>
        `;
    }

    // 4. General Helpful Response
    return `
        <strong>Again Era Bot here, trained on 1 Billion+ data points!</strong> 🎓
        <br><br>
        While I don't have a specific deep-dive for "${message}" at this moment, I have extensive knowledge across many areas! 
        <br><br>
        My expertise includes:
        <ul>
            <li>💻 <strong>Tech & Careers:</strong> AI, Development, Data Science, Design</li>
            <li>📖 <strong>Learning & Growth:</strong> Study tips, skill development, productivity</li>
            <li>💼 <strong>Professional Development:</strong> Freelancing, interviews, networking</li>
            <li>🎯 <strong>Life Skills:</strong> Time management, goal setting, motivation</li>
        </ul>
        Try asking me something like <strong>"How do I become an AI Engineer?"</strong>, <strong>"Tips for staying productive?"</strong>, or <strong>"How to build a portfolio?"</strong>
        <br><br>
        <em>I'm here as your expert guide - let's figure this out together!</em>
    `;
}

// Quick Action Handler
function sendQuickAction(actionText) {
    sendMessage(actionText);
}

// Event listeners
sendBtn.addEventListener('click', () => sendMessage());

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
