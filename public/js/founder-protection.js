(function () {
    const founderHTML = '<p class="founder-credit" style="margin-top: 10px; font-size: 0.8rem; opacity: 0.7;">Founder: <span class="founder-name" style="color: var(--primary-color); font-weight: bold;">Arsh Mathur</span></p>';

    function injectFounderCredit() {
        const footers = document.querySelectorAll('.footer-bottom, .footer-content, .bot-sidebar');
        footers.forEach(footer => {
            if (!footer.querySelector('.founder-credit')) {
                const div = document.createElement('div');
                div.innerHTML = founderHTML;
                footer.appendChild(div.firstChild);
            }
        });
    }

    // Initial injection
    injectFounderCredit();

    // Protection Logic: Monitor DOM for changes
    const observer = new MutationObserver((mutations) => {
        let needsRestore = false;
        mutations.forEach(mutation => {
            // Check if founder-credit was removed
            mutation.removedNodes.forEach(node => {
                if (node.classList && (node.classList.contains('founder-credit') || node.classList.contains('founder-name'))) {
                    needsRestore = true;
                }
            });
            // Check if it was hidden or modified
            if (mutation.type === 'attributes' && mutation.target.classList && mutation.target.classList.contains('founder-credit')) {
                if (mutation.target.style.display === 'none' || mutation.target.style.visibility === 'hidden' || mutation.target.style.opacity === '0') {
                    needsRestore = true;
                }
            }
        });

        if (needsRestore) {
            console.warn("AGAIN WISE: Founder credit is protected and cannot be removed.");
            injectFounderCredit();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class']
    });

    // Periodic check as a secondary safety
    setInterval(injectFounderCredit, 3000);
})();
