/**
 * AI Settings Manager for Career Bhai Bot
 * Manages AI preferences, model loading, and settings UI
 */

class AISettings {
    constructor() {
        this.settingsModal = null;
        this.loadingModal = null;
        this.init();
    }

    /**
     * Initialize settings system
     */
    init() {
        this.createSettingsButton();
        this.createSettingsModal();
        this.createLoadingModal();
        this.checkAutoLoad();
    }

    /**
     * Create settings button in sidebar
     */
    createSettingsButton() {
        const sidebar = document.querySelector('.bot-sidebar');
        if (!sidebar) return;

        const settingsBtn = document.createElement('button');
        settingsBtn.className = 'action-btn';
        settingsBtn.innerHTML = '<i class="fas fa-cog"></i> AI Settings';
        settingsBtn.style.marginTop = '10px';
        settingsBtn.onclick = () => this.showSettings();

        // Insert before exit button
        const exitBtn = sidebar.querySelector('a[href="index.html"]');
        if (exitBtn && exitBtn.parentElement) {
            exitBtn.parentElement.insertBefore(settingsBtn, exitBtn);
        }
    }

    /**
     * Create settings modal
     */
    createSettingsModal() {
        const modal = document.createElement('div');
        modal.className = 'ai-settings-modal';
        modal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10000;
            justify-content: center;
            align-items: center;
        `;

        modal.innerHTML = `
            <div style="background: #1a1a2e; padding: 30px; border-radius: 15px; max-width: 500px; width: 90%; border: 1px solid rgba(255,255,255,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 style="margin: 0; color: #00f3ff;">⚙️ AI Settings</h2>
                    <button onclick="aiSettings.hideSettings()" style="background: none; border: none; color: white; font-size: 24px; cursor: pointer;">&times;</button>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="color: #fff; font-size: 1rem; margin-bottom: 10px;">AI Mode</h3>
                    <select id="aiModeSelect" style="width: 100%; padding: 10px; background: #0f0f1e; color: white; border: 1px solid rgba(255,255,255,0.2); border-radius: 5px;">
                        <option value="auto">Auto (Smart Selection)</option>
                        <option value="lyzr">Lyzr API Only</option>
                        <option value="webllm">WebLLM Only</option>
                        <option value="ollama">Ollama Only</option>
                        <option value="knowledge">Knowledge Base Only</option>
                    </select>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="color: #fff; font-size: 1rem; margin-bottom: 10px;">WebLLM (Browser AI)</h3>
                    <div id="webllmStatus" style="padding: 10px; background: #0f0f1e; border-radius: 5px; margin-bottom: 10px;">
                        <div style="color: #888;">Checking status...</div>
                    </div>
                    <button id="loadWebLLMBtn" class="action-btn" style="width: 100%;">
                        <i class="fas fa-download"></i> Load WebLLM Model (~2GB)
                    </button>
                    <button id="clearWebLLMBtn" class="action-btn" style="width: 100%; margin-top: 10px; background: rgba(255,0,0,0.1); border-color: rgba(255,0,0,0.3);">
                        <i class="fas fa-trash"></i> Clear Cached Model
                    </button>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3 style="color: #fff; font-size: 1rem; margin-bottom: 10px;">Ollama (Desktop AI)</h3>
                    <div id="ollamaStatus" style="padding: 10px; background: #0f0f1e; border-radius: 5px; margin-bottom: 10px;">
                        <div style="color: #888;">Checking status...</div>
                    </div>
                    <a href="#" onclick="aiSettings.showOllamaGuide(); return false;" style="color: #00f3ff; text-decoration: none;">
                        <i class="fas fa-book"></i> Installation Guide
                    </a>
                </div>

                <div style="margin-bottom: 20px;">
                    <label style="display: flex; align-items: center; color: white; cursor: pointer;">
                        <input type="checkbox" id="autoLoadWebLLM" style="margin-right: 10px;">
                        Auto-load WebLLM on startup
                    </label>
                </div>

                <button onclick="aiSettings.saveSettings()" class="action-btn" style="width: 100%; background: linear-gradient(135deg, #00f3ff, #bc13fe);">
                    <i class="fas fa-save"></i> Save Settings
                </button>
            </div>
        `;

        document.body.appendChild(modal);
        this.settingsModal = modal;

        // Add event listeners
        document.getElementById('loadWebLLMBtn').onclick = () => this.loadWebLLM();
        document.getElementById('clearWebLLMBtn').onclick = () => this.clearWebLLM();

        // Update status on open
        this.updateStatus();
    }

    /**
     * Create loading modal
     */
    createLoadingModal() {
        const modal = document.createElement('div');
        modal.className = 'ai-loading-modal';
        modal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10001;
            justify-content: center;
            align-items: center;
        `;

        modal.innerHTML = `
            <div style="background: #1a1a2e; padding: 40px; border-radius: 15px; max-width: 400px; width: 90%; text-align: center; border: 1px solid rgba(255,255,255,0.1);">
                <div style="font-size: 48px; margin-bottom: 20px;">🤖</div>
                <h2 style="color: #00f3ff; margin-bottom: 10px;">Loading AI Model</h2>
                <div id="loadingMessage" style="color: #888; margin-bottom: 20px;">Initializing...</div>
                <div style="width: 100%; height: 20px; background: #0f0f1e; border-radius: 10px; overflow: hidden; margin-bottom: 10px;">
                    <div id="loadingProgress" style="width: 0%; height: 100%; background: linear-gradient(90deg, #00f3ff, #bc13fe); transition: width 0.3s;"></div>
                </div>
                <div id="loadingPercent" style="color: #fff; font-size: 1.2rem; font-weight: bold;">0%</div>
            </div>
        `;

        document.body.appendChild(modal);
        this.loadingModal = modal;
    }

    /**
     * Show settings modal
     */
    showSettings() {
        this.settingsModal.style.display = 'flex';
        this.updateStatus();

        // Load current settings
        const preferences = aiRouter.preferences;
        document.getElementById('aiModeSelect').value = aiRouter.mode;
        document.getElementById('autoLoadWebLLM').checked = preferences.autoLoadWebLLM || false;
    }

    /**
     * Hide settings modal
     */
    hideSettings() {
        this.settingsModal.style.display = 'none';
    }

    /**
     * Update status displays
     */
    async updateStatus() {
        // WebLLM status
        const webllmStatus = document.getElementById('webllmStatus');
        if (webLLM.isLoaded) {
            webllmStatus.innerHTML = '<div style="color: #00ff00;">✅ Loaded and Ready</div>';
            document.getElementById('loadWebLLMBtn').disabled = true;
            document.getElementById('loadWebLLMBtn').innerHTML = '<i class="fas fa-check"></i> Model Loaded';
        } else if (webLLM.isLoading) {
            webllmStatus.innerHTML = '<div style="color: #ffaa00;">⏳ Loading...</div>';
            document.getElementById('loadWebLLMBtn').disabled = true;
        } else {
            const isCached = await webLLM.isModelCached();
            if (isCached) {
                webllmStatus.innerHTML = '<div style="color: #888;">💾 Model Cached (Click to load)</div>';
            } else {
                webllmStatus.innerHTML = '<div style="color: #888;">📥 Not Loaded (~2GB download)</div>';
            }
            document.getElementById('loadWebLLMBtn').disabled = false;
        }

        // Ollama status
        const ollamaStatus = document.getElementById('ollamaStatus');
        const isOllamaAvailable = await aiRouter.isOllamaAvailable();
        if (isOllamaAvailable) {
            ollamaStatus.innerHTML = '<div style="color: #00ff00;">✅ Running and Available</div>';
        } else {
            ollamaStatus.innerHTML = '<div style="color: #ff6b6b;">❌ Not Running</div>';
        }
    }

    /**
     * Load WebLLM model
     */
    async loadWebLLM() {
        this.hideSettings();
        this.loadingModal.style.display = 'flex';

        const success = await webLLM.initialize({
            onProgress: (percent, message) => {
                document.getElementById('loadingProgress').style.width = percent + '%';
                document.getElementById('loadingPercent').textContent = percent + '%';
                document.getElementById('loadingMessage').textContent = message;
            },
            onLoaded: () => {
                setTimeout(() => {
                    this.loadingModal.style.display = 'none';
                    alert('✅ WebLLM loaded successfully! You can now use AI offline.');
                }, 1000);
            },
            onError: (error) => {
                this.loadingModal.style.display = 'none';
                alert('❌ Failed to load WebLLM: ' + error.message);
            }
        });
    }

    /**
     * Clear WebLLM cache
     */
    async clearWebLLM() {
        if (confirm('This will delete the cached model (~2GB). You\'ll need to download it again. Continue?')) {
            await webLLM.clearCache();
            await webLLM.reset();
            alert('✅ Cache cleared successfully!');
            this.updateStatus();
        }
    }

    /**
     * Save settings
     */
    saveSettings() {
        const mode = document.getElementById('aiModeSelect').value;
        const autoLoad = document.getElementById('autoLoadWebLLM').checked;

        aiRouter.setMode(mode);
        aiRouter.savePreferences({
            autoLoadWebLLM: autoLoad
        });

        alert('✅ Settings saved!');
        this.hideSettings();
    }

    /**
     * Check if should auto-load
     */
    async checkAutoLoad() {
        const preferences = aiRouter.preferences;
        if (preferences.autoLoadWebLLM && !webLLM.isLoaded && !webLLM.isLoading) {
            console.log('Auto-loading WebLLM...');
            // Load in background without showing modal
            await webLLM.initialize({
                onProgress: (percent, message) => {
                    console.log(`WebLLM loading: ${percent}% - ${message}`);
                }
            });
        }
    }

    /**
     * Show Ollama installation guide
     */
    showOllamaGuide() {
        const guide = `
📖 Ollama Installation Guide

1. Visit: https://ollama.ai/download
2. Download for your OS (Linux/Mac/Windows)
3. Install and run Ollama
4. Open terminal and run:
   ollama pull llama3.2
   (or: ollama pull phi3)

5. Ollama will start automatically
6. Refresh this page to connect!

Recommended models:
• llama3.2 (2GB) - Latest, great for chat
• phi3 (2.3GB) - Optimized for instructions
• mistral (4.1GB) - More powerful

Need help? Check the documentation at ollama.ai
        `;
        alert(guide);
    }
}

// Initialize settings manager
const aiSettings = new AISettings();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = aiSettings;
}
