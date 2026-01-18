document.addEventListener('DOMContentLoaded', () => {
    const promptsGrid = document.getElementById('promptsGrid');
    const categoryBtns = document.querySelectorAll('.cat-btn');
    const podTitle = document.getElementById('podTitle');
    const podText = document.getElementById('podText');
    const podCopyBtn = document.getElementById('podCopyBtn');

    // Initial Render
    renderPrompts(promptData);
    setPromptOfDay();

    // Category Filtering
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter
            const category = btn.getAttribute('data-category');
            const filtered = category === 'all'
                ? promptData
                : promptData.filter(p => p.category === category);

            renderPrompts(filtered);
        });
    });

    // Prompt of the Day Logic (Random for now, could be date-based)
    function setPromptOfDay() {
        const randomIndex = Math.floor(Math.random() * promptData.length);
        const prompt = promptData[randomIndex];

        podTitle.textContent = prompt.title;
        podText.textContent = `"${prompt.prompt}"`;

        podCopyBtn.onclick = () => copyToClipboard(prompt.prompt, podCopyBtn);
    }

    // Render Function
    function renderPrompts(prompts) {
        promptsGrid.innerHTML = '';

        prompts.forEach(prompt => {
            const card = document.createElement('div');
            card.className = 'prompt-card';

            // Icon mapping based on category
            let icon = 'fa-lightbulb';
            if (prompt.category === 'Mindset') icon = 'fa-brain';
            if (prompt.category === 'Study') icon = 'fa-book';
            if (prompt.category === 'Career') icon = 'fa-briefcase';
            if (prompt.category === 'Finance') icon = 'fa-coins';
            if (prompt.category === 'Productivity') icon = 'fa-clock';
            if (prompt.category === 'Tech') icon = 'fa-laptop-code';
            if (prompt.category === 'Health') icon = 'fa-heart-pulse';
            if (prompt.category === 'Social') icon = 'fa-comments';

            card.innerHTML = `
                <div>
                    <div class="prompt-header">
                        <div class="prompt-title">${prompt.title}</div>
                        <i class="fa-solid ${icon} prompt-icon"></i>
                    </div>
                    <div class="prompt-body">
                        "${prompt.prompt}"
                    </div>
                </div>
                <button class="copy-btn">
                    <i class="fa-regular fa-copy"></i> Copy Prompt
                </button>
            `;

            const copyBtn = card.querySelector('.copy-btn');
            copyBtn.addEventListener('click', () => copyToClipboard(prompt.prompt, copyBtn));

            promptsGrid.appendChild(card);
        });
    }

    // Copy Functionality
    function copyToClipboard(text, btn) {
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
            btn.classList.add('copied');

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('copied');
            }, 2000);
        });
    }
});
