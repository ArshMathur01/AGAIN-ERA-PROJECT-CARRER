# 🚀 Quick Start Guide - Enhanced AI Career Bot

## Instant Start (No Setup)

1. **Open the bot:**
   ```bash
   # Just open in browser
   open career-bot.html
   ```

2. **Start chatting!**
   - Uses Lyzr API by default (requires internet)
   - Falls back to Knowledge Base if offline
   - 10,000+ career Q&A ready to go

## Enable Offline AI (5 Minutes)

### Option 1: Browser AI (WebLLM)

1. Open Career Bhai bot
2. Click **⚙️ AI Settings** in sidebar
3. Click **Load WebLLM Model (~2GB)**
4. Wait 2-5 minutes for download
5. Done! Now works offline

**Pros:**
- ✅ Works in browser
- ✅ No installation needed
- ✅ Cached forever
- ✅ Good quality

**Cons:**
- ⚠️ 2GB download (one-time)
- ⚠️ Slower than desktop AI

### Option 2: Desktop AI (Ollama) - Recommended

1. **Install Ollama:**
   ```bash
   # Linux
   curl -fsSL https://ollama.ai/install.sh | sh
   
   # macOS
   brew install ollama
   
   # Windows: Download from ollama.ai
   ```

2. **Download model:**
   ```bash
   ollama pull llama3.2
   ```

3. **Start Ollama:**
   ```bash
   ollama serve
   ```

4. **Refresh Career Bhai** - Auto-detected!

**Pros:**
- ✅ Faster responses
- ✅ Better quality
- ✅ Multiple models available
- ✅ More powerful

**Cons:**
- ⚠️ Requires installation
- ⚠️ Uses more RAM

## Test It Out

Try these questions:

```
"How to become an AI engineer?"
"Best programming language for beginners"
"Data scientist vs data analyst"
"How to negotiate salary"
"Freelancing tips for developers"
```

## Check AI Status

1. Click **⚙️ AI Settings**
2. See which AI sources are available:
   - 🌐 Lyzr API (online)
   - 💻 WebLLM (loaded/not loaded)
   - 🖥️ Ollama (running/not running)
   - 📚 Knowledge Base (always available)

## Troubleshooting

### WebLLM Not Loading?
- Check RAM (need 8GB+)
- Try Chrome/Edge browser
- Clear cache and retry

### Ollama Not Detected?
```bash
# Check if running
ollama list

# Restart if needed
pkill ollama
ollama serve
```

### Slow Responses?
- Use Knowledge Base mode for instant answers
- Try smaller model: `ollama pull llama3.2`
- Close other applications

## Advanced Usage

### Change AI Mode

1. Open **⚙️ AI Settings**
2. Select mode:
   - **Auto** - Smart selection (recommended)
   - **Lyzr Only** - Cloud AI only
   - **WebLLM Only** - Browser AI only
   - **Ollama Only** - Desktop AI only
   - **Knowledge Base Only** - Instant answers

### Auto-Load WebLLM

1. Open **⚙️ AI Settings**
2. Check "Auto-load WebLLM on startup"
3. Save settings
4. Model loads automatically next time

## Need More Help?

- 📖 Full guide: `docs/AI-ENHANCEMENTS-README.md`
- 🖥️ Ollama setup: `docs/ollama-setup.md`
- 📝 Walkthrough: See artifacts folder

---

**That's it! You're ready to get AI-powered career guidance! 🎓**
