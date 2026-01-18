/**
 * AI Router for Career Bhai Bot
 * Intelligently routes requests to the best available AI source
 * Priority: Lyzr API → WebLLM → Knowledge Base
 */

class AIRouter {
    constructor() {
        this.mode = 'auto'; // auto, lyzr, openrouter, bytez, webllm, knowledge
        this.isOnline = navigator.onLine;
        this.preferences = this.loadPreferences();

        // Monitor connection status
        window.addEventListener('online', () => {
            this.isOnline = true;
            console.log('🌐 Connection restored');
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            console.log('📡 Connection lost - switching to offline mode');
        });
    }

    /**
     * Main routing function - determines which AI to use
     */
    async getResponse(message, conversationHistory = []) {
        const source = await this.determineSource();

        console.log(`🤖 Using AI source: ${source}`);

        try {
            switch (source) {
                case 'lyzr':
                    return await this.getLyzrResponse(message, conversationHistory);

                case 'webllm':
                    return await this.getWebLLMResponse(message, conversationHistory);

                case 'ollama':
                    return await this.getOllamaResponse(message, conversationHistory);

                case 'bytez':
                    return await this.getBytezResponse(message, conversationHistory);

                case 'openrouter':
                    return await this.getOpenRouterResponse(message, conversationHistory);

                case 'knowledge':
                default:
                    return this.getKnowledgeBaseResponse(message);
            }
        } catch (error) {
            console.error(`❌ ${source} failed:`, error);
            // Fallback to next available source
            return await this.fallback(message, source, conversationHistory);
        }
    }

    /**
     * Determine which AI source to use
     */
    async determineSource() {
        // Manual mode override
        if (this.mode !== 'auto') {
            return this.mode;
        }

        // Auto mode - intelligent selection

        // 1. Try Lyzr if online
        if (this.isOnline && this.preferences.useLyzr) {
            return 'lyzr';
        }

        // 2. Try OpenRouter if online
        if (this.isOnline && this.preferences.useOpenRouter) {
            return 'openrouter';
        }

        // 3. Try Bytez if online

        // 2. Try Ollama if available (check if running locally)
        if (this.preferences.useOllama && await this.isOllamaAvailable()) {
            return 'ollama';
        }

        // 3. Try WebLLM if loaded
        if (this.preferences.useWebLLM && typeof webLLM !== 'undefined' && webLLM.isLoaded) {
            return 'webllm';
        }

        // 4. Fallback to knowledge base
        return 'knowledge';
    }

    /**
     * Get response from Lyzr API
     */
    async getLyzrResponse(message, conversationHistory) {
        const API_URL = 'http://localhost:5000/api/chat';
        const SESSION_ID = this.getSessionId();

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                session_id: SESSION_ID,
                message: message
            }),
            timeout: 10000 // 10 second timeout
        });

        if (!response.ok) {
            throw new Error(`Lyzr API error: ${response.status}`);
        }

        const data = await response.json();

        if (data && data.response) {
            return {
                text: data.response,
                source: 'lyzr',
                formatted: this.formatResponse(data.response)
            };
        }

        throw new Error('Invalid Lyzr response format');
    }

    /**
     * Get response from Bytez API
     */
    async getBytezResponse(message, conversationHistory) {
        const API_URL = 'http://localhost:5000/api/chat/bytez';

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory
            }),
            timeout: 15000 // 15 second timeout
        });

        if (!response.ok) {
            throw new Error(`Bytez API error: ${response.status}`);
        }

        const data = await response.json();

        if (data && data.response) {
            return {
                text: data.response,
                source: 'bytez',
                formatted: this.formatResponse(data.response)
            };
        }

        throw new Error('Invalid Bytez response format');
    }

    /**
     * Get response from OpenRouter API
     */
    async getOpenRouterResponse(message, conversationHistory) {
        const API_URL = 'http://localhost:5000/api/chat/openrouter';

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory
            }),
            timeout: 15000
        });

        if (!response.ok) {
            throw new Error(`OpenRouter API error: ${response.status}`);
        }

        const data = await response.json();

        if (data && data.response) {
            return {
                text: data.response,
                source: 'openrouter',
                formatted: this.formatResponse(data.response)
            };
        }

        throw new Error('Invalid OpenRouter response format');
    }

    /**
     * Get response from WebLLM
     */
    async getWebLLMResponse(message, conversationHistory) {
        if (typeof webLLM === 'undefined' || !webLLM.isLoaded) {
            throw new Error('WebLLM not loaded');
        }

        const response = await webLLM.chat(message, conversationHistory);

        return {
            text: response,
            source: 'webllm',
            formatted: this.formatResponse(response)
        };
    }

    /**
     * Get response from Ollama (local)
     */
    async getOllamaResponse(message, conversationHistory) {
        const API_URL = 'http://localhost:5000/api/chat/ollama';

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory
            }),
            timeout: 15000
        });

        if (!response.ok) {
            throw new Error(`Ollama API error: ${response.status}`);
        }

        const data = await response.json();

        return {
            text: data.response,
            source: 'ollama',
            formatted: this.formatResponse(data.response)
        };
    }

    /**
     * Get response from Knowledge Base
     */
    getKnowledgeBaseResponse(message) {
        if (typeof KnowledgeBase === 'undefined') {
            return {
                text: "I'm currently in offline mode with limited capabilities. Please check your connection.",
                source: 'fallback',
                formatted: "I'm currently in offline mode with limited capabilities. Please check your connection."
            };
        }

        // Try pattern matching first
        const match = KnowledgeBase.matcher.findMatch(message);

        if (match) {
            return {
                text: match.a,
                source: 'knowledge',
                formatted: match.a,
                category: match.category
            };
        }

        // Fallback to generic response
        return {
            text: this.getGenericResponse(message),
            source: 'knowledge',
            formatted: this.getGenericResponse(message)
        };
    }

    /**
     * Fallback chain when primary source fails
     */
    async fallback(message, failedSource, conversationHistory) {
        console.log(`⚠️ Falling back from ${failedSource}`);

        const fallbackOrder = ['lyzr', 'openrouter', 'bytez', 'ollama', 'webllm', 'knowledge'];
        const startIndex = fallbackOrder.indexOf(failedSource) + 1;

        for (let i = startIndex; i < fallbackOrder.length; i++) {
            const source = fallbackOrder[i];

            try {
                switch (source) {
                    case 'lyzr':
                        if (this.isOnline) {
                            return await this.getLyzrResponse(message, conversationHistory);
                        }
                        break;

                    case 'bytez':
                        if (this.isOnline) {
                            return await this.getBytezResponse(message, conversationHistory);
                        }
                        break;

                    case 'openrouter':
                        if (this.isOnline) {
                            return await this.getOpenRouterResponse(message, conversationHistory);
                        }
                        break;

                    case 'ollama':
                        if (await this.isOllamaAvailable()) {
                            return await this.getOllamaResponse(message, conversationHistory);
                        }
                        break;

                    case 'webllm':
                        if (typeof webLLM !== 'undefined' && webLLM.isLoaded) {
                            return await this.getWebLLMResponse(message, conversationHistory);
                        }
                        break;

                    case 'knowledge':
                        return this.getKnowledgeBaseResponse(message);
                }
            } catch (error) {
                console.error(`${source} fallback failed:`, error);
                continue;
            }
        }

        // Ultimate fallback
        return {
            text: "I'm having trouble connecting to my AI systems. Please try again in a moment.",
            source: 'error',
            formatted: "I'm having trouble connecting to my AI systems. Please try again in a moment."
        };
    }

    /**
     * Check if Ollama is available
     */
    async isOllamaAvailable() {
        try {
            const response = await fetch('http://localhost:11434/api/tags', {
                method: 'GET',
                timeout: 2000
            });
            return response.ok;
        } catch {
            return false;
        }
    }

    /**
     * Format response (markdown to HTML)
     */
    formatResponse(text) {
        if (!text) return "";

        let formatted = text
            // Handle Bold
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Handle Italic
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            // Handle Code
            .replace(/`(.*?)`/g, '<code>$1</code>')
            // Handle Headings
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>');

        // Handle Markdown Tables
        if (formatted.includes('|')) {
            const lines = formatted.split('<br>');
            let inTable = false;
            let tableHtml = '<div class="table-container"><table class="career-table">';

            const processedLines = lines.map(line => {
                if (line.trim().startsWith('|')) {
                    if (!inTable) {
                        inTable = true;
                        return tableHtml + this.processTableRow(line);
                    }
                    if (line.includes('---') || line.includes(':---')) {
                        return ""; // Skip separator lines
                    }
                    return this.processTableRow(line);
                } else {
                    if (inTable) {
                        inTable = false;
                        return '</table></div>' + line;
                    }
                    return line;
                }
            });

            if (inTable) {
                processedLines.push('</table></div>');
            }

            formatted = processedLines.filter(l => l !== "").join('<br>');
        }

        // Final cleanup: replace newlines with <br> if not already done
        return formatted.replace(/\n/g, '<br>');
    }

    /**
     * Helper to process a markdown table row
     */
    processTableRow(line) {
        const cells = line.split('|').filter(c => c.trim() !== "" || line.indexOf('|') !== line.lastIndexOf('|'));
        // If it's the first row (header), use <th>
        const tag = line.includes('Parameter') || line.includes('Market Demand') ? 'th' : 'td';
        const rowContent = cells.map(cell => `<${tag}>${cell.trim()}</${tag}>`).join('');
        return `<tr>${rowContent}</tr>`;
    }

    /**
     * Get generic helpful response
     */
    getGenericResponse(message) {
        const keywords = KnowledgeBase.matcher.extractKeywords(message);

        return `<strong>🤖 Career Bhai here!</strong><br><br>
        I understand you're asking about <strong>${keywords.join(', ')}</strong>. While I don't have a specific deep-dive ready, I can help you with:<br><br>
        <strong>Career Guidance:</strong><br>
        • AI/ML Engineer paths<br>
        • Full Stack Development<br>
        • Data Science careers<br>
        • UI/UX Design<br>
        • Cybersecurity<br><br>
        <strong>Skills & Learning:</strong><br>
        • Programming languages<br>
        • Interview preparation<br>
        • Portfolio building<br><br>
        <strong>Career Growth:</strong><br>
        • Salary negotiation<br>
        • Freelancing tips<br>
        • Remote work strategies<br><br>
        Try asking me something specific like:<br>
        • "How to become an AI engineer?"<br>
        • "Best programming language for beginners"<br>
        • "How to prepare for technical interviews"<br><br>
        <em>💡 I'm always learning and improving!</em>`;
    }

    /**
     * Get or create session ID
     */
    getSessionId() {
        let sessionId = sessionStorage.getItem('career_bhai_session');
        if (!sessionId) {
            sessionId = 'session-' + Math.random().toString(36).substring(7);
            sessionStorage.setItem('career_bhai_session', sessionId);
        }
        return sessionId;
    }

    /**
     * Load user preferences
     */
    loadPreferences() {
        const defaults = {
            useLyzr: true,
            useOpenRouter: true,
            useBytez: true,
            useWebLLM: true,
            useOllama: true,
            preferredSource: 'auto'
        };

        try {
            const saved = localStorage.getItem('ai_preferences');
            return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
        } catch {
            return defaults;
        }
    }

    /**
     * Save user preferences
     */
    savePreferences(preferences) {
        this.preferences = { ...this.preferences, ...preferences };
        localStorage.setItem('ai_preferences', JSON.stringify(this.preferences));
    }

    /**
     * Set AI mode
     */
    setMode(mode) {
        const validModes = ['auto', 'lyzr', 'openrouter', 'bytez', 'webllm', 'ollama', 'knowledge'];
        if (validModes.includes(mode)) {
            this.mode = mode;
            console.log(`🔄 AI mode set to: ${mode}`);
        }
    }

    /**
     * Get current status
     */
    getStatus() {
        return {
            mode: this.mode,
            isOnline: this.isOnline,
            webLLMLoaded: typeof webLLM !== 'undefined' && webLLM.isLoaded,
            ollamaAvailable: false, // Will be checked async
            preferences: this.preferences
        };
    }
}

// Create singleton instance
const aiRouter = new AIRouter();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = aiRouter;
}
