/**
 * Web Search Integration for Career Bhai
 * Enables real-time knowledge from the internet
 * Uses multiple search APIs for comprehensive results
 */

class WebSearchManager {
    constructor() {
        this.searchAPIs = {
            serpapi: 'https://serpapi.com/search',
            brave: 'https://api.search.brave.com/res/v1/web/search',
            duckduckgo: 'https://api.duckduckgo.com/',
            custom: 'http://localhost:5000/api/search' // Our backend proxy
        };
        this.cache = new Map();
        this.cacheExpiry = 3600000; // 1 hour
    }

    /**
     * Search the web for career-related information
     */
    async search(query, options = {}) {
        const {
            maxResults = 5,
            useCache = true,
            searchEngine = 'custom'
        } = options;

        // Check cache first
        if (useCache) {
            const cached = this.getFromCache(query);
            if (cached) {
                console.log('📦 Using cached search results');
                return cached;
            }
        }

        try {
            console.log(`🔍 Searching web for: "${query}"`);

            // Use our backend proxy for search
            const results = await this.searchViaBackend(query, maxResults);

            // Cache results
            if (useCache) {
                this.saveToCache(query, results);
            }

            return results;

        } catch (error) {
            console.error('Search error:', error);
            return {
                success: false,
                error: error.message,
                results: []
            };
        }
    }

    /**
     * Search via backend proxy (recommended)
     */
    async searchViaBackend(query, maxResults) {
        const response = await fetch('http://localhost:5000/api/search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: query,
                maxResults: maxResults,
                careerFocused: true // Filter for career-related content
            }),
            timeout: 10000
        });

        if (!response.ok) {
            throw new Error(`Search API error: ${response.status}`);
        }

        return await response.json();
    }

    /**
     * Search DuckDuckGo (free, no API key needed)
     */
    async searchDuckDuckGo(query) {
        try {
            const response = await fetch(
                `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1`,
                { timeout: 5000 }
            );

            const data = await response.json();

            return {
                success: true,
                results: this.parseDuckDuckGoResults(data),
                source: 'DuckDuckGo'
            };
        } catch (error) {
            console.error('DuckDuckGo search failed:', error);
            return { success: false, results: [] };
        }
    }

    /**
     * Parse DuckDuckGo results
     */
    parseDuckDuckGoResults(data) {
        const results = [];

        // Abstract
        if (data.Abstract) {
            results.push({
                title: data.Heading || 'Overview',
                snippet: data.Abstract,
                url: data.AbstractURL,
                source: data.AbstractSource
            });
        }

        // Related topics
        if (data.RelatedTopics) {
            data.RelatedTopics.slice(0, 5).forEach(topic => {
                if (topic.Text) {
                    results.push({
                        title: topic.Text.split(' - ')[0],
                        snippet: topic.Text,
                        url: topic.FirstURL
                    });
                }
            });
        }

        return results;
    }

    /**
     * Enhance query for better career-focused results
     */
    enhanceQuery(query) {
        const careerKeywords = [
            'career', 'job', 'salary', 'interview', 'skills',
            'learning', 'roadmap', 'developer', 'engineer'
        ];

        const hasCareerKeyword = careerKeywords.some(keyword =>
            query.toLowerCase().includes(keyword)
        );

        if (!hasCareerKeyword) {
            return `${query} career guide`;
        }

        return query;
    }

    /**
     * Format search results for display
     */
    formatResults(searchData) {
        if (!searchData.success || !searchData.results || searchData.results.length === 0) {
            return '<em>No web results found.</em>';
        }

        let html = '<strong>🌐 Latest from the Web:</strong><br><br>';

        searchData.results.forEach((result, index) => {
            html += `<strong>${index + 1}. ${result.title}</strong><br>`;
            html += `${result.snippet}<br>`;
            if (result.url) {
                html += `<a href="${result.url}" target="_blank" style="color: #00f3ff;">Read more →</a><br>`;
            }
            html += '<br>';
        });

        return html;
    }

    /**
     * Cache management
     */
    getFromCache(query) {
        const cached = this.cache.get(query.toLowerCase());
        if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
            return cached.data;
        }
        return null;
    }

    saveToCache(query, data) {
        this.cache.set(query.toLowerCase(), {
            data: data,
            timestamp: Date.now()
        });

        // Limit cache size
        if (this.cache.size > 100) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
    }

    clearCache() {
        this.cache.clear();
        console.log('🗑️ Search cache cleared');
    }

    /**
     * Check if query needs web search
     */
    shouldSearchWeb(query) {
        const webSearchTriggers = [
            'latest', 'recent', 'current', 'new', 'trending',
            'today', '2026', '2025', 'news', 'update',
            'salary 2026', 'jobs 2026', 'market trends'
        ];

        return webSearchTriggers.some(trigger =>
            query.toLowerCase().includes(trigger)
        );
    }

    /**
     * Combine knowledge base + web search
     */
    async enhancedSearch(query, knowledgeBaseResult) {
        // Check if web search is needed
        if (!this.shouldSearchWeb(query)) {
            return knowledgeBaseResult;
        }

        console.log('🌐 Enhancing with web search...');

        // Get web results
        const webResults = await this.search(query, { maxResults: 3 });

        // Combine knowledge base + web results
        let enhanced = knowledgeBaseResult;

        if (webResults.success && webResults.results.length > 0) {
            enhanced += '<br><br>' + this.formatResults(webResults);
        }

        return enhanced;
    }
}

// Create singleton instance
const webSearch = new WebSearchManager();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = webSearch;
}
