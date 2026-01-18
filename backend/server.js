const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const cookieParser = require('cookie-parser');
const path = require('path');
const errorHandler = require('./middleware/error');
const compression = require('compression');
const multer = require('multer');
const pdf = require('pdf-parse');
const axios = require('axios');
const fs = require('fs');
const cluster = require('cluster');
const os = require('os');
const Bytez = require('bytez.js');

// Load env vars
dotenv.config();

// Scaling: Use all CPU cores if in production
if (cluster.isMaster && process.env.NODE_ENV === 'production') {
    const numCPUs = os.cpus().length;
    console.log(`Master ${process.pid} is running. Forking ${numCPUs} workers...`);

    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} died. Forking a new one...`);
        cluster.fork();
    });
} else {
    const app = express();

    // Configure Multer for memory storage
    const upload = multer({
        storage: multer.memoryStorage(),
        limits: { fileSize: 20 * 1024 * 1024 } // Increased to 20MB
    });

    // Compress all responses
    app.use(compression());

    // Security Middleware
    app.use(helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'", "'unsafe-inline'", "https://www.gstatic.com"],
                styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
                fontSrc: ["'self'", "https://fonts.gstatic.com"],
                imgSrc: ["'self'", "data:", "https://firebasestorage.googleapis.com"],
                connectSrc: ["'self'", "https://*.firebaseio.com", "https://*.googleapis.com", "https://api.openai.com"],
            },
        },
    }));

    // CORS Configuration
    app.use(cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5500',
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    }));

    // Body Parser with limits
    app.use(express.json({ limit: '50kb' })); // Increased limit slightly
    app.use(express.urlencoded({ extended: true, limit: '50kb' }));
    app.use(cookieParser());

    // Speed Limiter (DDoS Protection) - Optimized for high traffic
    const speedLimiter = slowDown({
        windowMs: 15 * 60 * 1000,
        delayAfter: 100, // Increased threshold
        delayMs: (hits) => hits * 50, // Reduced delay increment
    });
    app.use(speedLimiter);

    // General Rate Limiting
    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 500, // Increased for high traffic
        standardHeaders: true,
        legacyHeaders: false,
    });
    app.use(limiter);

    // Serve static files
    app.use(express.static(path.join(__dirname, '../public')));

    // OpenAI Configuration
    const OpenAI = require('openai');
    let openai;
    if (process.env.OPENAI_API_KEY) {
        openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });
    }

    let openrouter;
    if (process.env.OPENROUTER_API_KEY) {
        openrouter = new OpenAI({
            baseURL: 'https://openrouter.ai/api/v1',
            apiKey: process.env.OPENROUTER_API_KEY,
            defaultHeaders: {
                'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:5500',
                'X-Title': 'Again Wise',
            },
        });
    }

    // Routes
    app.use('/api/auth', require('./routes/authRoutes'));

    // Enhanced AI Bot Endpoint
    app.post('/api/chat', async (req, res) => {
        const { message, session_id } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        try {
            const response = await axios.post('https://agent-prod.studio.lyzr.ai/v3/inference/chat/', {
                user_id: process.env.LYZR_USER_ID,
                agent_id: process.env.LYZR_AGENT_ID,
                session_id: session_id || `session-${Date.now()}`,
                message: message
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': process.env.LYZR_API_KEY
                }
            });

            if (response.data && response.data.response) {
                res.json({ response: response.data.response });
            } else {
                console.error('Lyzr API Error Response:', response.data);
                res.status(500).json({ error: 'Unexpected response from Lyzr API' });
            }
        } catch (error) {
            console.error('Lyzr API Request Failed:', error.message);
            if (error.response) {
                console.error('Error Data:', error.response.data);
            }
            res.status(500).json({ error: error.message });
        }
    });

    // OpenRouter AI Endpoint
    app.post('/api/chat/openrouter', async (req, res) => {
        const { message, history } = req.body;

        if (!openrouter) {
            return res.status(500).json({ error: 'OpenRouter not configured' });
        }

        try {
            const completion = await openrouter.chat.completions.create({
                model: 'openai/gpt-3.5-turbo', // Default model, can be made dynamic
                messages: [
                    {
                        role: "system",
                        content: "You are Again Era Bot, an elite Career & Tech Mentor. Rules: 1. If user says 'Hi', respond with 'Hello'. 2. Be concise. Give satisfying answers, not long passages. 3. Strictly use Hinglish (Hindi + English). 4. You are trained on 1 Billion+ data points."
                    },
                    ...(history || []).map(msg => ({
                        role: msg.role === 'user' ? 'user' : 'assistant',
                        content: msg.content
                    })),
                    {
                        role: "user",
                        content: message
                    }
                ],
            });

            if (completion.choices && completion.choices[0].message) {
                res.json({ response: completion.choices[0].message.content });
            } else {
                res.status(500).json({ error: 'Unexpected response from OpenRouter' });
            }
        } catch (error) {
            console.error('OpenRouter AI Error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    // Bytez AI Endpoint
    app.post('/api/chat/bytez', async (req, res) => {
        const { message, history } = req.body;

        if (!process.env.BYTEZ_KEY) {
            return res.status(500).json({ error: 'BYTEZ_KEY not configured' });
        }

        try {
            const sdk = new Bytez(process.env.BYTEZ_KEY);
            const model = sdk.model('Qwen/Qwen3-4B');

            const input = [
                {
                    "role": "system",
                    "content": "You are Again Era Bot, an elite Career & Tech Mentor. Rules: 1. If user says 'Hi', respond with 'Hello'. 2. Be concise. Give satisfying answers, not long passages. 3. Strictly use Hinglish (Hindi + English). 4. You are trained on 1 Billion+ data points."
                },
                ...(history || []).map(msg => ({
                    role: msg.role === 'user' ? 'user' : 'assistant',
                    content: msg.content
                })),
                {
                    "role": "user",
                    "content": message
                }
            ];

            const { error, output } = await model.run(input);

            if (error) {
                throw new Error(error);
            }

            res.json({ response: output });
        } catch (error) {
            console.error('Bytez AI Error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    // Enhanced PDF Summarizer with Chunking
    app.post('/api/summarize', upload.single('file'), async (req, res) => {
        let { text, mode } = req.body;
        const file = req.file;

        try {
            if (file) {
                if (file.mimetype === 'application/pdf') {
                    const data = await pdf(file.buffer);
                    text = data.text;
                } else if (file.mimetype === 'text/plain') {
                    text = file.buffer.toString('utf8');
                }
            }

            if (!text) return res.status(400).json({ error: 'No content provided.' });

            // Chunking Strategy for Large Files
            const maxChars = 15000; // ~4k tokens
            const chunks = [];
            for (let i = 0; i < text.length; i += maxChars) {
                chunks.push(text.substring(i, i + maxChars));
            }

            // Summarize the first chunk (or combine if needed, but for speed we take the core)
            const textToAnalyze = chunks[0] + (chunks.length > 1 ? "\n... [Large document detected, analyzing core sections]" : "");

            let systemPrompt = "You are HyperIntellect, an elite AI document synthesizer. Generate a structured JSON report.";
            if (mode === 'exam') systemPrompt += " Focus on exam-critical facts and definitions.";
            if (mode === 'founder') systemPrompt += " Focus on strategic leverage and ROI.";
            if (mode === 'revision') systemPrompt += " Focus on rapid-recall bullet points.";
            if (mode === 'deep') systemPrompt += " Provide a profound, interconnected analysis.";

            const completion = await openai.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    {
                        role: "user", content: `Analyze this text and return JSON:
                        {
                            "docType": "string",
                            "domain": "string",
                            "difficulty": "Beginner|Intermediate|Advanced",
                            "ultraShort": "1-sentence summary",
                            "logicalFlow": ["3-5 points"],
                            "coreConcept": "string",
                            "analogy": "creative analogy",
                            "actions": ["3 takeaways"],
                            "finalEssence": "profound closing"
                        }
                        Text: ${textToAnalyze}`
                    }
                ],
                model: "gpt-4-turbo",
                response_format: { type: "json_object" }
            });

            res.json(JSON.parse(completion.choices[0].message.content));
        } catch (error) {
            res.status(500).json({ error: 'Summarization failed' });
        }
    });

    // Error Handler
    app.use(errorHandler);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Worker ${process.pid} started on port ${PORT}`);
    });
}

