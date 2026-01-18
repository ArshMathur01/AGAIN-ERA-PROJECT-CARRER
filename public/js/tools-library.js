document.addEventListener('DOMContentLoaded', () => {
    const toolsGrid = document.getElementById('toolsGrid');
    const searchInput = document.getElementById('toolSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Initial Render
    renderTools(toolsData);

    // Search Functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterAndRender(searchTerm, getActiveFilter());
    });

    // Filter Functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter
            const filter = btn.getAttribute('data-filter');
            const searchTerm = searchInput.value.toLowerCase();
            filterAndRender(searchTerm, filter);
        });
    });

    function getActiveFilter() {
        return document.querySelector('.filter-btn.active').getAttribute('data-filter');
    }

    function filterAndRender(searchTerm, category) {
        const filtered = toolsData.filter(tool => {
            const matchesSearch = tool.name.toLowerCase().includes(searchTerm) ||
                tool.desc.toLowerCase().includes(searchTerm) ||
                tool.category.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || tool.category === category;

            return matchesSearch && matchesCategory;
        });
        renderTools(filtered);
    }

    function renderTools(tools) {
        toolsGrid.innerHTML = '';

        if (tools.length === 0) {
            toolsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.5);">No tools found matching your criteria.</p>';
            return;
        }

        tools.forEach(tool => {
            const card = document.createElement('div');
            card.className = 'tool-card';

            card.innerHTML = `
                <div class="tool-category">${tool.category}</div>
                <div class="tool-icon">
                    <i class="fa-solid ${tool.icon}"></i>
                </div>
                <h3 class="tool-name">${tool.name}</h3>
                <p class="tool-desc">${tool.desc}</p>
                <a href="${tool.link}" target="_blank" class="visit-btn">
                    Visit Tool <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.8rem; margin-left: 5px;"></i>
                </a>
            `;

            toolsGrid.appendChild(card);
        });
    }
});
