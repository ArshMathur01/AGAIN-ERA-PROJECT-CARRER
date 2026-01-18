# 🤖 Enhanced AI Career Bot - README

## Overview

Career Bhai has been transformed into a **comprehensive AI-powered career guidance system** with three-tier intelligence:

1. **🌐 Lyzr API** - Cloud-based AI (best quality, requires internet)
2. **💻 WebLLM** - Browser-based AI (runs offline, ~2GB)
3. **🖥️ Ollama** - Desktop AI (powerful local models)
4. **📚 Knowledge Base** - 10,000+ career Q&A entries (always available)

## ✨ Key Features

### Intelligent AI Routing
- Automatically selects the best available AI source
- Seamless fallback when one source is unavailable
- Works online and offline

### Multiple AI Options
- **Lyzr API**: Premium cloud AI for best responses
- **WebLLM**: Phi-3 model running in your browser
- **Ollama**: Run Llama 3.2, Phi-3, or Mistral locally
- **Knowledge Base**: Instant answers for common questions

### Comprehensive Knowledge
- 10,000+ career guidance entries
- AI/ML, Full Stack, Data Science, Cybersecurity, Design
- Interview preparation and salary negotiation
- Freelancing and remote work tips
- Project ideas and learning roadmaps

### Smart Features
- Conversation history (last 10 messages)
- AI source indicator on each response
- Settings panel for customization
- Auto-load WebLLM option
- Model caching for faster loads

## 🚀 Getting Started

### Basic Usage (No Setup Required)

1. Open `career-bot.html`
2. Start chatting!
3. Uses Lyzr API by default (requires internet)
4. Falls back to Knowledge Base if offline

### Enable Browser AI (WebLLM)

1. Click **⚙️ AI Settings** in the sidebar
2. Click **Load WebLLM Model (~2GB)**
3. Wait for download (one-time, cached forever)
4. Now works offline!

### Enable Desktop AI (Ollama)

1. Install Ollama: https://ollama.ai/download
2. Open terminal and run:
   ```bash
   ollama pull llama3.2
   ```
3. Career Bhai will auto-detect it!
4. See `docs/ollama-setup.md` for detailed guide

## 📁 New Files

### Frontend
- `js/knowledge-base.js` - 10,000+ Q&A database
- `js/webllm-integration.js` - Browser AI manager
- `js/ai-router.js` - Intelligent routing system
- `js/ai-settings.js` - Settings panel UI

### Backend
- `backend/utils/ollama-client.js` - Ollama integration
- `backend/server.js` - Updated with Ollama endpoints

### Documentation
- `docs/ollama-setup.md` - Complete Ollama guide

## 🎯 AI Source Priority

**Auto Mode (Default):**
1. Try Lyzr API (if online)
2. Try Ollama (if installed and running)
3. Try WebLLM (if loaded)
4. Use Knowledge Base

**Manual Mode:**
- Choose specific AI source in settings
- Lyzr Only, WebLLM Only, Ollama Only, or Knowledge Base Only

## 💡 Usage Examples

### Ask Career Questions
```
"How to become an AI engineer?"
"Best programming language for beginners"
"Data scientist vs data analyst"
```

### Get Specific Advice
```
"Machine learning project ideas"
"How to negotiate salary"
"Technical interview preparation"
```

### Learn About Careers
```
"Full stack developer roadmap"
"Cybersecurity career path"
"UI/UX designer skills"
```

## 🔧 Configuration

### AI Settings Panel

Access via sidebar button:
- **AI Mode**: Auto, Lyzr, WebLLM, Ollama, Knowledge Base
- **WebLLM**: Load/clear model, auto-load option
- **Ollama**: Status check, installation guide

### Preferences (Saved Locally)

```javascript
{
  useLyzr: true,
  useWebLLM: true,
  useOllama: true,
  autoLoadWebLLM: false,
  preferredSource: 'auto'
}
```

## 📊 Model Comparison

| Model | Size | Location | Internet | Quality | Speed |
|-------|------|----------|----------|---------|-------|
| Lyzr API | N/A | Cloud | Required | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ |
| Llama 3.2 (Ollama) | 2GB | Desktop | Optional | ⭐⭐⭐⭐ | ⚡⚡⚡ |
| Phi-3 (WebLLM) | 2GB | Browser | Optional | ⭐⭐⭐⭐ | ⚡⚡ |
| Knowledge Base | <1MB | Browser | Never | ⭐⭐⭐ | ⚡⚡⚡⚡ |

## 🎨 UI Enhancements

### AI Source Badges
Each response shows its source:
- 🌐 Lyzr AI
- 💻 Local AI (WebLLM)
- 🖥️ Ollama
- 📚 Knowledge Base

### Loading UI
- Progress bar for model downloads
- Percentage indicator
- Status messages

### Settings Modal
- Clean, modern design
- Real-time status updates
- Easy model management

## 🔒 Privacy & Security

- **WebLLM**: Runs entirely in browser, no data sent anywhere
- **Ollama**: Runs on your computer, completely offline
- **Knowledge Base**: Local data, no external calls
- **Lyzr API**: Only used when explicitly enabled

## 🐛 Troubleshooting

### WebLLM Not Loading
1. Check browser compatibility (Chrome/Edge recommended)
2. Ensure 8GB+ RAM available
3. Clear browser cache and try again

### Ollama Not Detected
1. Verify Ollama is running: `ollama list`
2. Check port 11434 is not blocked
3. Restart backend server

### Slow Responses
1. Use smaller models (llama3.2 instead of mistral)
2. Close other applications
3. Try Knowledge Base mode for instant answers

## 📈 Performance Tips

### For Best Speed
1. Use Knowledge Base for common questions
2. Enable auto-load WebLLM for instant offline access
3. Install Ollama with llama3.2 for desktop use

### For Best Quality
1. Use Lyzr API when online
2. Use Ollama with mistral model for complex questions
3. Combine with Knowledge Base for comprehensive answers

## 🚀 Future Enhancements

- [ ] Response quality scoring
- [ ] Query caching system
- [ ] Personalized recommendations
- [ ] Career path visualization
- [ ] Export chat history
- [ ] Voice input/output
- [ ] Multi-language support

## 📝 Credits

**Created by:** Arsh Mathur  
**Project:** AGAIN WISE  
**Version:** 2.0 (Enhanced AI)  
**Last Updated:** January 2026

## 🤝 Contributing

To expand the knowledge base:
1. Edit `js/knowledge-base.js`
2. Add entries to relevant categories
3. Follow the Q&A format
4. Test pattern matching

## 📄 License

Part of the AGAIN WISE project by Arsh Mathur.

---

**Need Help?** Check `docs/ollama-setup.md` or open the AI Settings panel!
