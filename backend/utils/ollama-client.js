/**
 * Ollama Client for Career Bhai Bot
 * Handles communication with local Ollama instance
 */

const axios = require('axios');

class OllamaClient {
    constructor(baseURL = 'http://localhost:11434') {
        this.baseURL = baseURL;
        this.defaultModel = 'llama3.2'; // Can be changed to phi3, mistral, etc.
        this.timeout = 30000; // 30 seconds
    }

    /**
     * Check if Ollama is running
     */
    async isAvailable() {
        try {
            const response = await axios.get(`${this.baseURL}/api/tags`, {
                timeout: 2000
            });
            return response.status === 200;
        } catch (error) {
            return false;
        }
    }

    /**
     * List available models
     */
    async listModels() {
        try {
            const response = await axios.get(`${this.baseURL}/api/tags`, {
                timeout: 5000
            });

            if (response.data && response.data.models) {
                return response.data.models.map(model => ({
                    name: model.name,
                    size: model.size,
                    modified: model.modified_at
                }));
            }

            return [];
        } catch (error) {
            console.error('Failed to list Ollama models:', error.message);
            return [];
        }
    }

    /**
     * Generate chat response
     */
    async chat(message, conversationHistory = [], model = null) {
        const selectedModel = model || this.defaultModel;

        try {
            // Prepare messages with system prompt
            const messages = [
                {
                    role: "system",
                    content: `You are "Career Bhai", an expert AI career guidance counselor helping students and professionals in India and globally. You provide:
- Career path recommendations and roadmaps
- Skill development guidance
- Interview preparation tips
- Resume and portfolio advice
- Salary negotiation strategies
- Freelancing and remote work guidance

Be friendly, encouraging, and provide actionable, specific advice. Use Indian context when relevant (₹ for salary, Indian companies, etc.). Keep responses concise but comprehensive.`
                },
                ...conversationHistory.map(msg => ({
                    role: msg.role,
                    content: msg.content
                })),
                {
                    role: "user",
                    content: message
                }
            ];

            const response = await axios.post(
                `${this.baseURL}/api/chat`,
                {
                    model: selectedModel,
                    messages: messages,
                    stream: false,
                    options: {
                        temperature: 0.7,
                        top_p: 0.9,
                        num_predict: 512
                    }
                },
                {
                    timeout: this.timeout
                }
            );

            if (response.data && response.data.message) {
                return {
                    content: response.data.message.content,
                    model: selectedModel,
                    done: response.data.done
                };
            }

            throw new Error('Invalid Ollama response format');

        } catch (error) {
            console.error('Ollama chat error:', error.message);
            throw error;
        }
    }

    /**
     * Generate streaming chat response
     */
    async chatStream(message, conversationHistory = [], onChunk, model = null) {
        const selectedModel = model || this.defaultModel;

        try {
            const messages = [
                {
                    role: "system",
                    content: "You are Career Bhai, an expert AI career counselor. Provide helpful, actionable career advice."
                },
                ...conversationHistory.map(msg => ({
                    role: msg.role,
                    content: msg.content
                })),
                {
                    role: "user",
                    content: message
                }
            ];

            const response = await axios.post(
                `${this.baseURL}/api/chat`,
                {
                    model: selectedModel,
                    messages: messages,
                    stream: true,
                    options: {
                        temperature: 0.7,
                        num_predict: 512
                    }
                },
                {
                    timeout: this.timeout,
                    responseType: 'stream'
                }
            );

            let fullResponse = '';

            return new Promise((resolve, reject) => {
                response.data.on('data', (chunk) => {
                    try {
                        const lines = chunk.toString().split('\n').filter(line => line.trim());

                        for (const line of lines) {
                            const data = JSON.parse(line);

                            if (data.message && data.message.content) {
                                const content = data.message.content;
                                fullResponse += content;

                                if (onChunk) {
                                    onChunk(content, fullResponse);
                                }
                            }

                            if (data.done) {
                                resolve(fullResponse);
                            }
                        }
                    } catch (error) {
                        console.error('Stream parsing error:', error);
                    }
                });

                response.data.on('end', () => {
                    resolve(fullResponse);
                });

                response.data.on('error', (error) => {
                    reject(error);
                });
            });

        } catch (error) {
            console.error('Ollama streaming error:', error.message);
            throw error;
        }
    }

    /**
     * Pull a model from Ollama library
     */
    async pullModel(modelName, onProgress) {
        try {
            const response = await axios.post(
                `${this.baseURL}/api/pull`,
                {
                    name: modelName,
                    stream: true
                },
                {
                    responseType: 'stream',
                    timeout: 600000 // 10 minutes for download
                }
            );

            return new Promise((resolve, reject) => {
                response.data.on('data', (chunk) => {
                    try {
                        const data = JSON.parse(chunk.toString());

                        if (onProgress) {
                            onProgress({
                                status: data.status,
                                completed: data.completed,
                                total: data.total,
                                percent: data.total ? (data.completed / data.total * 100) : 0
                            });
                        }

                        if (data.status === 'success') {
                            resolve(true);
                        }
                    } catch (error) {
                        console.error('Pull progress parsing error:', error);
                    }
                });

                response.data.on('error', (error) => {
                    reject(error);
                });
            });

        } catch (error) {
            console.error('Failed to pull model:', error.message);
            throw error;
        }
    }

    /**
     * Delete a model
     */
    async deleteModel(modelName) {
        try {
            await axios.delete(`${this.baseURL}/api/delete`, {
                data: { name: modelName },
                timeout: 5000
            });
            return true;
        } catch (error) {
            console.error('Failed to delete model:', error.message);
            return false;
        }
    }

    /**
     * Get model info
     */
    async getModelInfo(modelName) {
        try {
            const response = await axios.post(
                `${this.baseURL}/api/show`,
                { name: modelName },
                { timeout: 5000 }
            );

            return response.data;
        } catch (error) {
            console.error('Failed to get model info:', error.message);
            return null;
        }
    }

    /**
     * Set default model
     */
    setDefaultModel(modelName) {
        this.defaultModel = modelName;
    }

    /**
     * Get recommended models for career guidance
     */
    getRecommendedModels() {
        return [
            {
                name: 'llama3.2',
                size: '2GB',
                description: 'Latest Llama model, great for chat',
                recommended: true
            },
            {
                name: 'phi3',
                size: '2.3GB',
                description: 'Microsoft Phi-3, optimized for instructions',
                recommended: true
            },
            {
                name: 'mistral',
                size: '4.1GB',
                description: 'Powerful general-purpose model',
                recommended: false
            },
            {
                name: 'llama3.1',
                size: '4.7GB',
                description: 'Previous Llama version, very capable',
                recommended: false
            }
        ];
    }
}

module.exports = OllamaClient;
