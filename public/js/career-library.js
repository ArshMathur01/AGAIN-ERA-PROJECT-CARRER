document.addEventListener('DOMContentLoaded', () => {
    const careerGrid = document.getElementById('careerGrid');
    const searchInput = document.getElementById('careerSearch');
    const modal = document.getElementById('careerModal');
    const modalContent = document.getElementById('modalContent');

    const filterContainer = document.getElementById('filterContainer');
    let currentCategory = 'all';

    // Initial Render
    renderCareers(careerData);

    // Filter Functionality
    function filterCareers() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = careerData.filter(career => {
            const matchesSearch = career.title.toLowerCase().includes(searchTerm) ||
                career.category.toLowerCase().includes(searchTerm) ||
                career.skills.some(skill => skill.toLowerCase().includes(searchTerm));

            const matchesCategory = currentCategory === 'all' || career.category === currentCategory;

            return matchesSearch && matchesCategory;
        });
        renderCareers(filtered);
    }

    // Search Event
    searchInput.addEventListener('input', filterCareers);

    // Category Filter Event
    filterContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Update UI
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            // Update State and Filter
            currentCategory = e.target.getAttribute('data-category');
            filterCareers();
        }
    });

    // Render Function
    function renderCareers(careers) {
        careerGrid.innerHTML = '';

        if (careers.length === 0) {
            careerGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.5);">No careers found matching your search.</p>';
            return;
        }

        careers.forEach(career => {
            const card = document.createElement('div');
            card.className = 'career-card';
            card.innerHTML = `
                <div>
                    <span class="tag" style="margin-bottom: 15px; display: inline-block;">${career.category}</span>
                    <h3>${career.title}</h3>
                    <p>${career.overview}</p>
                    <div class="tags">
                        ${career.skills.slice(0, 3).map(skill => `<span class="tag" style="background: rgba(255,255,255,0.03); color: var(--text-color);">${skill}</span>`).join('')}
                        ${career.skills.length > 3 ? `<span class="tag" style="background: rgba(255,255,255,0.03); color: var(--text-color);">+${career.skills.length - 3} more</span>` : ''}
                    </div>
                </div>
                <button class="btn btn-secondary" style="width: 100%; margin-top: 20px; font-size: 0.9rem;">View Roadmap & Details</button>
            `;

            card.addEventListener('click', () => openModal(career));
            careerGrid.appendChild(card);
        });
    }

    // Modal Logic
    function openModal(career) {
        const html = `
            <button class="close-modal" onclick="document.getElementById('careerModal').style.display='none'">&times;</button>
            
            <div class="detail-section">
                <span class="tag">${career.category}</span>
                <h2 style="margin-top: 10px; border: none;">${career.title}</h2>
                <p style="font-size: 1.1rem; color: rgba(224,224,224,0.8);">${career.overview}</p>
            </div>

            <div class="detail-section">
                <h3><i class="fa-solid fa-star"></i> Why This Matters</h3>
                <p>${career.importance}</p>
            </div>

            <div class="detail-section">
                <h3><i class="fa-solid fa-layer-group"></i> Key Skills</h3>
                <div class="tags">
                    ${career.skills.map(skill => `<span class="tag" style="font-size: 0.9rem;">${skill}</span>`).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3><i class="fa-solid fa-road"></i> Learning Roadmap</h3>
                
                <div class="roadmap-step">
                    <h4>Beginner (0-3 Months)</h4>
                    <p>${career.roadmap.beginner}</p>
                </div>
                <div class="roadmap-step">
                    <h4>Intermediate (3-6 Months)</h4>
                    <p>${career.roadmap.intermediate}</p>
                </div>
                <div class="roadmap-step">
                    <h4>Advanced (6-12 Months)</h4>
                    <p>${career.roadmap.advanced}</p>
                </div>
                <div class="roadmap-step" style="border-left-color: var(--secondary-color);">
                    <h4>Expert (12+ Months)</h4>
                    <p>${career.roadmap.expert}</p>
                </div>
            </div>

            <div class="detail-section">
                <h3><i class="fa-solid fa-money-bill-wave"></i> Salary Expectations</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div style="background: rgba(255,255,255,0.03); padding: 15px; border-radius: 10px;">
                        <h4 style="color: var(--heading-color); margin-bottom: 5px;">🇮🇳 India</h4>
                        <p style="color: var(--primary-color); font-weight: bold;">${career.salary.india}</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.03); padding: 15px; border-radius: 10px;">
                        <h4 style="color: var(--heading-color); margin-bottom: 5px;">🌍 Global</h4>
                        <p style="color: var(--secondary-color); font-weight: bold;">${career.salary.global}</p>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3><i class="fa-solid fa-laptop-code"></i> Free Learning Resources</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px;">
                    ${career.resources ? career.resources.map(resource => `
                        <a href="${resource.url}" target="_blank" style="text-decoration: none; color: inherit;">
                            <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 10px; display: flex; align-items: center; gap: 10px; transition: 0.2s; border: 1px solid rgba(255,255,255,0.1);" onmouseover="this.style.borderColor='var(--primary-color)'; this.style.background='rgba(0, 243, 255, 0.1)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='rgba(255,255,255,0.05)'">
                                <i class="${resource.icon}" style="color: var(--primary-color); font-size: 1.2rem;"></i>
                                <span style="font-size: 0.9rem; font-weight: 500;">${resource.name}</span>
                            </div>
                        </a>
                    `).join('') : '<p style="color: rgba(255,255,255,0.5);">No specific resources available.</p>'}
                </div>
            </div>
        `;

        modalContent.innerHTML = html;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Close Modal on Outside Click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close Modal Button Logic (delegated)
    modal.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-modal')) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});
