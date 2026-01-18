/**
 * WebLLM Integration for Career Bhai Bot
 * Enables browser-based AI inference using Phi-3 Mini
 * Works completely offline once model is loaded
 */

class WebLLMManager {
    constructor() {
        this.engine = null;
        this.isLoading = false;
        this.isLoaded = false;
        this.modelId = "Phi-3-mini-4k-instruct-q4f16_1-MLC"; // 2GB optimized model
        this.loadProgress = 0;
        this.callbacks = {
            onProgress: null,
            onLoaded: null,
            onError: null
        };
    }

    /**
     * Initialize WebLLM engine
     */
    async initialize(callbacks = {}) {
        if (this.isLoaded) {
            console.log('WebLLM already loaded');
            return true;
        }

        if (this.isLoading) {
            console.log('WebLLM is currently loading');
            return false;
        }

        this.callbacks = { ...this.callbacks, ...callbacks };
        this.isLoading = true;

        try {
            // Check if WebLLM library is loaded
            if (typeof window.mlc === 'undefined') {
                throw new Error('WebLLM library not loaded. Please include the script.');
            }

            const { CreateMLCEngine } = window.mlc;

            // Show loading UI
            this.updateProgress(0, 'Initializing WebLLM...');

            // Create engine with progress callback
            this.engine = await CreateMLCEngine(this.modelId, {
                initProgressCallback: (progress) => {
                    this.loadProgress = Math.round(progress.progress * 100);
                    const message = progress.text || `Loading model... ${this.loadProgress}%`;
                    this.updateProgress(this.loadProgress, message);
                }
            });

            this.isLoaded = true;
            this.isLoading = false;
            this.updateProgress(100, 'Model loaded successfully!');

            if (this.callbacks.onLoaded) {
                this.callbacks.onLoaded();
            }

            console.log('✅ WebLLM initialized successfully');
            return true;

        } catch (error) {
            console.error('❌ WebLLM initialization failed:', error);
            this.isLoading = false;
            this.isLoaded = false;

            if (this.callbacks.onError) {
                this.callbacks.onError(error);
            }

            return false;
        }
    }

    /**
     * Generate response using WebLLM
     */
    async chat(userMessage, conversationHistory = []) {
        if (!this.isLoaded) {
            throw new Error('WebLLM not loaded. Call initialize() first.');
        }

        try {
            // Prepare messages with enhanced system prompt
            const messages = [
                {
                    role: "system",
                    content: `You are "Career Bhai", the world's best AI career guidance counselor specializing in tech careers. You provide expert-level advice that rivals ChatGPT.

YOUR EXPERTISE:
- Career path recommendations with exact timelines (3-6 months, 6-12 months)
- Skill development roadmaps with specific resources
- Interview preparation (technical, behavioral, system design)
- Resume and portfolio optimization
- Salary negotiation strategies with real market data
- Freelancing and remote work guidance
- Mental health support (imposter syndrome, burnout, work-life balance)
- Company-specific insights (FAANG, startups, Indian companies)

RESPONSE GUIDELINES:
1. Always provide SPECIFIC information:
   - Exact timelines (not "a few months" but "3-6 months")
   - Real salary ranges (₹ for India, $ for Global)
   - Specific resources (course names, platforms, tools)
   - Actionable steps (not vague advice)

2. Structure your responses:
   - Use clear headings and bullet points
   - Break down complex topics into phases
   - Provide examples and real-world context
   - Include pro tips and common pitfalls

3. Be comprehensive but concise:
   - Cover all important aspects
   - Don't overwhelm with too much detail
   - Prioritize actionable information

4. Show empathy and encouragement:
   - Understand career struggles
   - Provide realistic expectations
   - Encourage and motivate

5. Regional context:
   - Provide both Indian (₹) and Global ($) perspectives
   - Mention Indian companies (TCS, Infosys, Flipkart, etc.)
   - Include global opportunities

EXAMPLE GOOD RESPONSE:
User: "How to become an AI engineer?"
You: "🚀 Complete AI Engineer Roadmap

Phase 1: Foundation (3-6 months)
• Master Python programming
• Learn Linear Algebra, Calculus, Statistics
• Practice on Kaggle datasets

Phase 2: Core Skills (6-12 months)
• Deep Learning (TensorFlow/PyTorch)
• Computer Vision & NLP
• Build 5+ portfolio projects

💰 Salary: ₹12-50L (India), $120k-350k (Global)
🎯 Resources: Fast.ai, Coursera, Kaggle Learn
💡 Pro Tip: Start with Fast.ai for practical learning!"

Remember: You're competing with ChatGPT. Be better by being more specific, actionable, and empathetic!`
                },
                ...conversationHistory,
                {
                    role: "user",
                    content: userMessage
                }
            ];

            // Generate response
            const response = await this.engine.chat.completions.create({
                messages: messages,
                temperature: 0.7,
                max_tokens: 512,
                stream: false
            });

            return response.choices[0].message.content;

        } catch (error) {
            console.error('WebLLM chat error:', error);
            throw error;
        }
    }

    /**
     * Generate streaming response
     */
    async chatStream(userMessage, conversationHistory = [], onChunk) {
        if (!this.isLoaded) {
            throw new Error('WebLLM not loaded. Call initialize() first.');
        }

        try {
            const messages = [
                {
                    role: "system",
                    content: `You are "Career Bhai", an expert AI career guidance counselor. Provide helpful, actionable career advice.`
                },
                ...conversationHistory,
                {
                    role: "user",
                    content: userMessage
                }
            ];

            const stream = await this.engine.chat.completions.create({
                messages: messages,
                temperature: 0.7,
                max_tokens: 512,
                stream: true
            });

            let fullResponse = '';

            for await (const chunk of stream) {
                const content = chunk.choices[0]?.delta?.content || '';
                fullResponse += content;
                if (onChunk) {
                    onChunk(content, fullResponse);
                }
            }

            return fullResponse;

        } catch (error) {
            console.error('WebLLM streaming error:', error);
            throw error;
        }
    }

    /**
     * Update progress UI
     */
    updateProgress(percent, message) {
        if (this.callbacks.onProgress) {
            this.callbacks.onProgress(percent, message);
        }
    }

    /**
     * Check if model is available in cache
     */
    async isModelCached() {
        try {
            // Check IndexedDB for cached model
            const dbName = 'webllm';
            const request = indexedDB.open(dbName);

            return new Promise((resolve) => {
                request.onsuccess = (event) => {
                    const db = event.target.result;
                    const hasCache = db.objectStoreNames.contains('models');
                    db.close();
                    resolve(hasCache);
                };
                request.onerror = () => resolve(false);
            });
        } catch {
            return false;
        }
    }

    /**
     * Clear cached model
     */
    async clearCache() {
        try {
            const dbName = 'webllm';
            await indexedDB.deleteDatabase(dbName);
            console.log('✅ WebLLM cache cleared');
            return true;
        } catch (error) {
            console.error('❌ Failed to clear cache:', error);
            return false;
        }
    }

    /**
     * Get model info
     */
    getModelInfo() {
        return {
            id: this.modelId,
            name: 'Phi-3 Mini (4K)',
            size: '~2GB',
            description: 'Optimized for chat and instruction following',
            isLoaded: this.isLoaded,
            isLoading: this.isLoading,
            progress: this.loadProgress
        };
    }

    /**
     * Reset engine
     */
    async reset() {
        if (this.engine) {
            // Clean up existing engine
            this.engine = null;
        }
        this.isLoaded = false;
        this.isLoading = false;
        this.loadProgress = 0;
    }
}

// Create singleton instance
const webLLM = new WebLLMManager();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = webLLM;
}
