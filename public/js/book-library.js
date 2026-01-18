document.addEventListener('DOMContentLoaded', () => {
    const bookGrid = document.getElementById('bookGrid');
    const searchInput = document.getElementById('bookSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Initial Render
    renderBooks(bookData);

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
        const filtered = bookData.filter(book => {
            const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
                book.author.toLowerCase().includes(searchTerm) ||
                book.desc.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || book.category === category;

            return matchesSearch && matchesCategory;
        });
        renderBooks(filtered);
    }

    function renderBooks(books) {
        bookGrid.innerHTML = '';

        if (books.length === 0) {
            bookGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.5);">No books found matching your criteria.</p>';
            return;
        }

        books.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';

            // Generate stars
            const stars = Array(5).fill(0).map((_, i) => {
                if (i < Math.floor(book.rating)) return '<i class="fa-solid fa-star"></i>';
                if (i < book.rating) return '<i class="fa-solid fa-star-half-stroke"></i>';
                return '<i class="fa-regular fa-star"></i>';
            }).join('');

            card.innerHTML = `
                <div class="book-category">${book.category}</div>
                <h3 class="book-title">${book.title}</h3>
                <div class="book-author">by ${book.author}</div>
                <p class="book-desc">${book.desc}</p>
                
                <div class="book-meta">
                    <span class="rating">${stars} ${book.rating}</span>
                    <span>${book.year}</span>
                </div>

                <div class="book-actions">
                    <a href="${book.link}" target="_blank" class="btn btn-primary btn-sm">Buy / View</a>
                    ${book.freeLink ? `<a href="${book.freeLink}" target="_blank" class="btn btn-secondary btn-sm">Free PDF</a>` : '<span class="btn btn-secondary btn-sm" style="opacity: 0.5; cursor: not-allowed;">No PDF</span>'}
                </div>
            `;

            bookGrid.appendChild(card);
        });
    }
});
