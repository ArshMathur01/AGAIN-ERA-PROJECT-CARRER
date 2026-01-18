# Ollama Setup Guide for Career Bhai Bot

## What is Ollama?

Ollama is a tool that lets you run powerful AI models locally on your computer. This means:
- ✅ **Complete Privacy** - Your conversations never leave your device
- ✅ **Works Offline** - No internet required once models are downloaded
- ✅ **Free Forever** - No API costs or subscriptions
- ✅ **Fast Responses** - No network latency

## Installation

### Linux

```bash
# Download and install
curl -fsSL https://ollama.ai/install.sh | sh

# Start Ollama service
ollama serve
```

### macOS

```bash
# Download from website
# Visit: https://ollama.ai/download

# Or use Homebrew
brew install ollama

# Start Ollama
ollama serve
```

### Windows

1. Download installer from: https://ollama.ai/download
2. Run the installer
3. Ollama will start automatically

## Recommended Models for Career Guidance

### 1. Llama 3.2 (Recommended)
```bash
ollama pull llama3.2
```
- **Size:** ~2GB
- **Best for:** General chat, career advice
- **Speed:** Fast
- **Quality:** Excellent

### 2. Phi-3 (Also Great)
```bash
ollama pull phi3
```
- **Size:** ~2.3GB
- **Best for:** Instruction following, specific questions
- **Speed:** Very fast
- **Quality:** Excellent for its size

### 3. Mistral (More Powerful)
```bash
ollama pull mistral
```
- **Size:** ~4.1GB
- **Best for:** Complex reasoning, detailed answers
- **Speed:** Moderate
- **Quality:** Superior

## Quick Start

1. **Install Ollama** (see above)

2. **Pull a model:**
   ```bash
   ollama pull llama3.2
   ```

3. **Verify it's running:**
   ```bash
   ollama list
   ```
   You should see your downloaded models

4. **Test it:**
   ```bash
   ollama run llama3.2 "Hello, how are you?"
   ```

5. **Use with Career Bhai:**
   - Ollama runs automatically in the background
   - Career Bhai will detect it and use it automatically
   - Check AI Settings in the bot to verify connection

## Usage Tips

### Switching Models

To use a different model:
```bash
# Pull the model first
ollama pull phi3

# It will be available in Career Bhai's AI Settings
```

### Checking Status

```bash
# List all downloaded models
ollama list

# Check if Ollama is running
curl http://localhost:11434/api/tags
```

### Removing Models

```bash
# Remove a model to free up space
ollama rm mistral
```

## Performance Optimization

### System Requirements

**Minimum:**
- 8GB RAM
- 10GB free disk space
- Modern CPU (2015+)

**Recommended:**
- 16GB+ RAM
- 20GB+ free disk space
- GPU (optional, but faster)

### GPU Acceleration

Ollama automatically uses your GPU if available:
- **NVIDIA:** CUDA support built-in
- **AMD:** ROCm support on Linux
- **Apple Silicon:** Metal acceleration

### Memory Management

If Ollama uses too much RAM:
```bash
# Set memory limit (example: 4GB)
OLLAMA_MAX_LOADED_MODELS=1 ollama serve
```

## Troubleshooting

### Ollama Not Detected

1. **Check if running:**
   ```bash
   curl http://localhost:11434/api/tags
   ```

2. **Restart Ollama:**
   ```bash
   # Linux/Mac
   pkill ollama
   ollama serve
   
   # Windows
   # Restart from system tray
   ```

3. **Check firewall:**
   - Ensure port 11434 is not blocked

### Model Download Fails

1. **Check internet connection**
2. **Check disk space:**
   ```bash
   df -h
   ```
3. **Try again:**
   ```bash
   ollama pull llama3.2
   ```

### Slow Responses

1. **Use smaller model:**
   ```bash
   ollama pull llama3.2  # Instead of larger models
   ```

2. **Close other applications** to free up RAM

3. **Check CPU usage:**
   ```bash
   top  # or htop
   ```

### Connection Refused

1. **Ensure Ollama is running:**
   ```bash
   ollama serve
   ```

2. **Check port:**
   ```bash
   netstat -an | grep 11434
   ```

3. **Restart Career Bhai backend:**
   ```bash
   cd backend
   npm start
   ```

## Advanced Configuration

### Custom Port

```bash
# Run on different port
OLLAMA_HOST=0.0.0.0:8080 ollama serve
```

Then update `backend/utils/ollama-client.js`:
```javascript
const ollamaClient = new OllamaClient('http://localhost:8080');
```

### Model Parameters

Create a `Modelfile` for custom settings:
```
FROM llama3.2

# Set temperature (creativity)
PARAMETER temperature 0.7

# Set context window
PARAMETER num_ctx 4096

# Custom system prompt
SYSTEM You are Career Bhai, an expert career counselor...
```

Load custom model:
```bash
ollama create career-bhai -f Modelfile
ollama run career-bhai
```

### Running as Service

**Linux (systemd):**
```bash
sudo systemctl enable ollama
sudo systemctl start ollama
```

**macOS:**
Ollama runs automatically on startup after installation.

**Windows:**
Ollama runs as a Windows service automatically.

## Model Comparison

| Model | Size | Speed | Quality | Best For |
|-------|------|-------|---------|----------|
| llama3.2 | 2GB | ⚡⚡⚡ | ⭐⭐⭐⭐ | General chat |
| phi3 | 2.3GB | ⚡⚡⚡⚡ | ⭐⭐⭐⭐ | Instructions |
| mistral | 4.1GB | ⚡⚡ | ⭐⭐⭐⭐⭐ | Complex tasks |
| llama3.1 | 4.7GB | ⚡⚡ | ⭐⭐⭐⭐⭐ | Detailed answers |

## Security & Privacy

- ✅ All data stays on your device
- ✅ No telemetry or tracking
- ✅ Open source (Apache 2.0 license)
- ✅ No account required
- ✅ Completely offline capable

## Getting Help

- **Documentation:** https://github.com/ollama/ollama
- **Discord:** https://discord.gg/ollama
- **Issues:** https://github.com/ollama/ollama/issues

## Next Steps

1. ✅ Install Ollama
2. ✅ Pull llama3.2 model
3. ✅ Open Career Bhai bot
4. ✅ Check AI Settings to verify connection
5. ✅ Start chatting offline!

---

**Created by:** Arsh Mathur  
**For:** AGAIN WISE Career Bhai Bot  
**Last Updated:** January 2026
