document.addEventListener('DOMContentLoaded', () => {
    const analyzeBtn = document.getElementById('analyzeBtn');
    const textInput = document.getElementById('textInput');
    const fileInput = document.getElementById('fileInput');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingStatus = document.getElementById('loadingStatus');
    const resultsContainer = document.getElementById('resultsContainer');
    const reportBody = document.getElementById('reportBody');
    const modeBtns = document.querySelectorAll('.mode-btn');

    let currentMode = 'deep';

    // Mode Selection
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.getAttribute('data-mode');
        });
    });

    // File Upload Handling
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type === 'text/plain') {
                const reader = new FileReader();
                reader.onload = (e) => {
                    textInput.value = e.target.result;
                };
                reader.readAsText(file);
            } else {
                textInput.value = `[File selected: ${file.name}]`;
                // Optional: disable text input to prevent confusion, or let user clear it
            }
        }
    });

    // Analyze Button Click
    analyzeBtn.addEventListener('click', () => {
        const file = fileInput.files[0];
        let text = textInput.value.trim();

        if (!file && !text) {
            alert('Please enter some text or upload a document first.');
            return;
        }

        if (text.startsWith('[File selected:')) {
            text = ""; // Ignore the placeholder text
        }

        // Show Loading
        loadingOverlay.style.display = 'flex';
        resultsContainer.style.display = 'none';

        const formData = new FormData();
        formData.append('mode', currentMode);

        if (file) {
            formData.append('file', file);
        } else {
            formData.append('text', text);
        }

        // Call Backend API
        fetch('http://localhost:5000/api/summarize', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                if (data.error) {
                    throw new Error(data.error);
                }

                const report = generateHyperReport(data, currentMode);
                reportBody.innerHTML = report;

                loadingOverlay.style.display = 'none';
                resultsContainer.style.display = 'block';
                resultsContainer.scrollIntoView({ behavior: 'smooth' });
            })
            .catch(err => {
                console.error(err);
                loadingOverlay.style.display = 'none';
                alert('Error generating summary: ' + err.message + '. Make sure the backend server is running on port 5000.');
            });
    });

    // HyperIntellect Report Generation Logic (Rendering)
    function generateHyperReport(data, mode) {
        return `
            <!-- Layer 1: Intelligence -->
            <div class="report-section">
                <span class="layer-badge">LAYER 1: DOCUMENT INTELLIGENCE</span>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; background: rgba(255,255,255,0.05); padding: 20px; border-radius: 10px;">
                        <div><strong>TYPE:</strong> ${data.docType}</div>
                        <div><strong>DOMAIN:</strong> ${data.domain}</div>
                        <div><strong>DIFFICULTY:</strong> ${data.difficulty}</div>
                        <div><strong>MODE:</strong> ${mode.toUpperCase()}</div>
                    </div>
                </div>
            </div>

            <!-- Layer 3: Ultra-Short Summary -->
            <div class="report-section">
                <span class="layer-badge">LAYER 3: INTELLIGENT SUMMARIZATION</span>
                <div class="section-title"><i class="fa-solid fa-bolt"></i> ULTRA-SHORT SUMMARY</div>
                <div class="section-content">
                    <p style="font-size: 1.1rem; border-left: 3px solid var(--hyper-accent); padding-left: 15px;">
                        ${data.ultraShort}
                    </p>
                </div>
            </div>

            <!-- Layer 2: Structural Deconstruction -->
            <div class="report-section">
                <span class="layer-badge">LAYER 2: STRUCTURAL DECONSTRUCTION</span>
                <div class="section-title"><i class="fa-solid fa-network-wired"></i> LOGICAL FLOW</div>
                <div class="section-content">
                    <ul class="bullet-list">
                        ${data.logicalFlow.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <!-- Layer 4: Cognitive Enhancement -->
            <div class="report-section">
                <span class="layer-badge">LAYER 4: COGNITIVE ENHANCEMENT</span>
                <div class="section-title"><i class="fa-solid fa-brain"></i> CONCEPTUAL CLARITY</div>
                <div class="section-content">
                    <p><strong>Core Concept:</strong> ${data.coreConcept}</p>
                    <p><strong>Analogy:</strong> ${data.analogy}</p>
                </div>
            </div>

            <!-- Layer 5: Action & Application -->
            <div class="report-section">
                <span class="layer-badge">LAYER 5: ACTION & APPLICATION</span>
                <div class="section-title"><i class="fa-solid fa-person-running"></i> ${mode === 'founder' ? 'DECISION INSIGHTS' : 'PRACTICAL STEPS'}</div>
                <div class="section-content">
                    <ul class="bullet-list">
                        ${data.actions.map(a => `<li>${a}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <!-- Final Essence -->
            <div class="key-takeaway">
                <div class="section-title" style="margin-bottom: 10px; color: var(--hyper-accent);">
                    <i class="fa-solid fa-star"></i> FINAL ESSENCE
                </div>
                <p style="margin: 0; font-size: 1.1rem;">
                    "${data.finalEssence}"
                </p>
            </div>
        `;
    }

    function getMostFrequent(arr) {
        if (!arr) return null;
        const hashmap = arr.reduce((acc, val) => {
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {});
        return Object.keys(hashmap).reduce((a, b) => hashmap[a] > hashmap[b] ? a : b);
    }
});
