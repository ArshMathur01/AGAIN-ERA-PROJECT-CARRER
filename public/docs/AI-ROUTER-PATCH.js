// Add this code to js/ai-router.js after line 53 (after the getResponse method closing brace)

// Replace the existing getResponse method with this enhanced version:

/*
async getResponse(message, conversationHistory = []) {
    const source = await this.determineSource();
    
    console.log(`🤖 Using AI source: ${source}`);
    
    // Check if web search is needed
    const needsWebSearch = this.shouldSearchWeb(message);
    
    try {
        let response;
        
        switch (source) {
            case 'lyzr':
                response = await this.getLyzrResponse(message, conversationHistory);
                break;
            
            case 'webllm':
                response = await this.getWebLLMResponse(message, conversationHistory);
                break;
            
            case 'ollama':
                response = await this.getOllamaResponse(message, conversationHistory);
                break;
            
            case 'knowledge':
            default:
                response = this.getKnowledgeBaseResponse(message);
        }

        // Enhance with web search if needed
        if (needsWebSearch && typeof webSearch !== 'undefined') {
            console.log('🌐 Enhancing response with web search...');
            try {
                const webResults = await webSearch.search(message, { maxResults: 3 });
                
                if (webResults.success && webResults.results.length > 0) {
                    const webContent = webSearch.formatResults(webResults);
                    response.text += '\n\n' + webContent;
                    response.formatted += '<br><br>' + webContent;
                    response.webSearchUsed = true;
                }
            } catch (webError) {
                console.error('Web search failed:', webError);
                // Continue without web search
            }
        }

        return response;

    } catch (error) {
        console.error(`❌ ${source} failed:`, error);
        // Fallback to next available source
        return await this.fallback(message, source, conversationHistory);
    }
}

// Add this new method after getResponse:

shouldSearchWeb(query) {
    const webSearchTriggers = [
        'latest', 'recent', 'current', 'new', 'trending',
        'today', '2026', '2025', 'news', 'update',
        'salary 2026', 'jobs 2026', 'market trends',
        'hiring', 'layoffs', 'tech news'
    ];

    return webSearchTriggers.some(trigger => 
        query.toLowerCase().includes(trigger)
    );
}
*/
