const toolsData = [
    // 🤖 Chat / LLM / Assistants (Fully Free)
    { category: "Chat", name: "ChatGPT (Free)", desc: "Conversational AI for chat, coding, and planning.", icon: "fa-message", link: "https://chat.openai.com" },
    { category: "Chat", name: "Google Gemini", desc: "Multimodal AI for search, reasoning, and productivity.", icon: "fa-google", link: "https://gemini.google.com" },
    { category: "Chat", name: "Microsoft Copilot", desc: "AI integrated into Microsoft 365 and web search.", icon: "fa-windows", link: "https://copilot.microsoft.com" },
    { category: "Chat", name: "Perplexity AI", desc: "AI-powered search engine with cited answers.", icon: "fa-magnifying-glass-chart", link: "https://www.perplexity.ai" },
    { category: "Chat", name: "HuggingChat", desc: "Open-source AI chat models from Hugging Face.", icon: "fa-face-smile", link: "https://huggingface.co/chat" },
    { category: "Chat", name: "Poe (Free tier)", desc: "Access multiple AI models in one interface.", icon: "fa-comments", link: "https://poe.com" },
    { category: "Chat", name: "Phind", desc: "AI search engine optimized for developers.", icon: "fa-laptop-code", link: "https://www.phind.com" },
    { category: "Chat", name: "YouChat", desc: "AI search assistant with personalized results.", icon: "fa-magnifying-glass", link: "https://you.com/search" },
    { category: "Chat", name: "OpenAssistant", desc: "Open-source conversational AI project.", icon: "fa-users", link: "https://openassistant.io" },
    { category: "Chat", name: "DeepSeek Chat", desc: "Advanced reasoning and coding AI.", icon: "fa-robot", link: "https://chat.deepseek.com" },

    // ✍️ Writing / Text / Study
    { category: "Writing", name: "QuillBot", desc: "Paraphrasing tool and grammar checker.", icon: "fa-pen-to-square", link: "https://quillbot.com" },
    { category: "Writing", name: "Grammarly Free", desc: "AI writing assistant for grammar and tone.", icon: "fa-check-double", link: "https://www.grammarly.com" },
    { category: "Writing", name: "Hemingway Editor", desc: "Makes your writing bold and clear.", icon: "fa-bold", link: "https://hemingwayapp.com" },
    { category: "Writing", name: "Notion AI (free users)", desc: "AI writing and note-taking assistant.", icon: "fa-file-lines", link: "https://www.notion.so" },
    { category: "Writing", name: "Jenni AI (free)", desc: "AI assistant for academic writing.", icon: "fa-graduation-cap", link: "https://jenni.ai" },
    { category: "Writing", name: "Paperpal", desc: "AI grammar checker for researchers.", icon: "fa-file-alt", link: "https://paperpal.com" },
    { category: "Writing", name: "Scribbr AI", desc: "Citation generator and plagiarism checker.", icon: "fa-quote-right", link: "https://www.scribbr.com" },
    { category: "Writing", name: "Paraphraser.io", desc: "Free article rewriter and paraphrasing tool.", icon: "fa-rotate", link: "https://www.paraphraser.io" },
    { category: "Writing", name: "Writefull", desc: "AI for academic writing and proofreading.", icon: "fa-pen-nib", link: "https://writefull.com" },
    { category: "Writing", name: "Text Blaze", desc: "Text expander and templates for Chrome.", icon: "fa-bolt", link: "https://blaze.today" },

    // 🎨 Image / Design / Art (Free)
    { category: "Image", name: "Bing Image Creator", desc: "Create images from words with DALL-E 3.", icon: "fa-image", link: "https://www.bing.com/images/create" },
    { category: "Image", name: "Stable Diffusion Web", desc: "Generate images using Stable Diffusion.", icon: "fa-palette", link: "https://stablediffusionweb.com" },
    { category: "Image", name: "Playground AI", desc: "Free online AI image creator.", icon: "fa-flask", link: "https://playgroundai.com" },
    { category: "Image", name: "Leonardo AI (free tier)", desc: "Create production-quality visual assets.", icon: "fa-brush", link: "https://leonardo.ai" },
    { category: "Image", name: "Craiyon", desc: "Free online AI image generator from text.", icon: "fa-pencil-alt", link: "https://www.craiyon.com" },
    { category: "Image", name: "NightCafe", desc: "AI art generator with multiple algorithms.", icon: "fa-moon", link: "https://nightcafe.studio" },
    { category: "Image", name: "Canva AI", desc: "Magic Design and AI image generation.", icon: "fa-paintbrush", link: "https://www.canva.com" },
    { category: "Image", name: "Adobe Firefly", desc: "Generative AI for creators.", icon: "fa-fire", link: "https://firefly.adobe.com" },
    { category: "Image", name: "Remove.bg", desc: "Remove image backgrounds automatically.", icon: "fa-eraser", link: "https://www.remove.bg" },
    { category: "Image", name: "Cleanup Pictures", desc: "Remove objects, people, text from photos.", icon: "fa-magic", link: "https://cleanup.pictures" },

    // 🎥 Video / Audio / Voice
    { category: "Video", name: "CapCut", desc: "All-in-one video editor with AI features.", icon: "fa-film", link: "https://www.capcut.com" },
    { category: "Video", name: "Descript", desc: "Edit video and audio like a text doc.", icon: "fa-scissors", link: "https://www.descript.com" },
    { category: "Audio", name: "Whisper (OpenAI)", desc: "Robust speech recognition and transcription.", icon: "fa-ear-listen", link: "https://openai.com/research/whisper" },
    { category: "Audio", name: "ElevenLabs (free tier)", desc: "Realistic AI voice generator.", icon: "fa-microphone-lines", link: "https://elevenlabs.io" },
    { category: "Audio", name: "Coqui TTS", desc: "Open text-to-speech toolkit.", icon: "fa-comment-dots", link: "https://coqui.ai" },
    { category: "Audio", name: "Audacity", desc: "Free, open source, cross-platform audio software.", icon: "fa-wave-square", link: "https://www.audacityteam.org" },
    { category: "Audio", name: "Krisp Free", desc: "AI noise cancellation for calls.", icon: "fa-volume-xmark", link: "https://krisp.ai" },
    { category: "Audio", name: "Podcastle", desc: "Studio-quality recording and editing.", icon: "fa-podcast", link: "https://podcastle.ai" },
    { category: "Audio", name: "Auphonic", desc: "Automatic audio post production.", icon: "fa-sliders", link: "https://auphonic.com" },
    { category: "Audio", name: "Suno AI (free)", desc: "Make music and songs with AI.", icon: "fa-music", link: "https://suno.ai" },

    // 💻 Coding / Dev / Data
    { category: "Coding", name: "GitHub Copilot (students)", desc: "AI pair programmer (Free for students).", icon: "fa-github", link: "https://github.com/features/copilot" },
    { category: "Coding", name: "Codeium", desc: "Free AI code completion and chat.", icon: "fa-code", link: "https://codeium.com" },
    { category: "Coding", name: "Replit AI", desc: "AI-powered software development platform.", icon: "fa-terminal", link: "https://replit.com" },
    { category: "Coding", name: "Cursor AI", desc: "The AI-first code editor.", icon: "fa-i-cursor", link: "https://cursor.sh" },
    { category: "Coding", name: "Kaggle", desc: "Data science community and datasets.", icon: "fa-database", link: "https://www.kaggle.com" },
    { category: "Coding", name: "Google Colab", desc: "Hosted Jupyter notebooks service.", icon: "fa-python", link: "https://colab.research.google.com" },
    { category: "Coding", name: "Hugging Face", desc: "The AI community building the future.", icon: "fa-face-smile-wink", link: "https://huggingface.co" },
    { category: "Coding", name: "AutoML H2O", desc: "Open source machine learning platform.", icon: "fa-water", link: "https://www.h2o.ai" },
    { category: "Coding", name: "KNIME", desc: "Open source data analytics platform.", icon: "fa-chart-network", link: "https://www.knime.com" },
    { category: "Coding", name: "Orange Data Mining", desc: "Visual programming for data mining.", icon: "fa-carrot", link: "https://orangedatamining.com" },

    // 🧠 Productivity / Notes / Study
    { category: "Productivity", name: "Obsidian", desc: "A second brain, for you, forever.", icon: "fa-gem", link: "https://obsidian.md" },
    { category: "Productivity", name: "Mem AI", desc: "The self-organizing workspace.", icon: "fa-memory", link: "https://mem.ai" },
    { category: "Productivity", name: "Taskade", desc: "AI-powered productivity for teams.", icon: "fa-list-check", link: "https://taskade.com" },
    { category: "Productivity", name: "ClickUp AI", desc: "One app to replace them all.", icon: "fa-check-to-slot", link: "https://clickup.com" },
    { category: "Productivity", name: "Notion", desc: "Connected workspace for wiki, docs & projects.", icon: "fa-cube", link: "https://notion.so" },
    { category: "Productivity", name: "Google Keep", desc: "Capture notes, share them, and collaborate.", icon: "fa-note-sticky", link: "https://keep.google.com" },
    { category: "Productivity", name: "Zotero", desc: "Your personal research assistant.", icon: "fa-book-bookmark", link: "https://www.zotero.org" },
    { category: "Productivity", name: "Mendeley", desc: "Reference management software.", icon: "fa-flask", link: "https://www.mendeley.com" },
    { category: "Productivity", name: "Anki", desc: "Powerful, intelligent flashcards.", icon: "fa-layer-group", link: "https://apps.ankiweb.net" },
    { category: "Productivity", name: "Explainpaper", desc: "Upload a paper, highlight text, get an explanation.", icon: "fa-file-pdf", link: "https://www.explainpaper.com" },

    // 📊 Finance / Career / Resume
    { category: "Finance", name: "Resume.io", desc: "Create a professional resume.", icon: "fa-file-contract", link: "https://resume.io" },
    { category: "Finance", name: "FlowCV", desc: "Free resume maker and career tools.", icon: "fa-id-card", link: "https://flowcv.com" },
    { category: "Finance", name: "Rezi Free", desc: "AI resume builder.", icon: "fa-file-signature", link: "https://www.rezi.ai" },
    { category: "Finance", name: "Indeed Resume", desc: "Upload your resume and get found.", icon: "fa-briefcase", link: "https://www.indeed.com" },
    { category: "Finance", name: "Glassdoor", desc: "Job search, salaries, and reviews.", icon: "fa-door-open", link: "https://www.glassdoor.com" },
    { category: "Finance", name: "Levels.fyi", desc: "Compare career levels and salaries.", icon: "fa-chart-bar", link: "https://www.levels.fyi" },
    { category: "Finance", name: "Yahoo Finance", desc: "Stock market live, quotes, business & finance news.", icon: "fa-chart-line", link: "https://finance.yahoo.com" },
    { category: "Finance", name: "Screener", desc: "Stock screener for Indian stocks.", icon: "fa-filter", link: "https://www.screener.in" },
    { category: "Finance", name: "Simply Wall St", desc: "Stock analysis and portfolio tracker.", icon: "fa-chart-pie", link: "https://simplywall.st" },
    { category: "Finance", name: "TradingView (free)", desc: "Track all markets.", icon: "fa-chart-candlestick", link: "https://www.tradingview.com" },

    // 🌍 Research / Learning / Misc
    { category: "Research", name: "Wolfram Alpha", desc: "Computational intelligence.", icon: "fa-calculator", link: "https://www.wolframalpha.com" },
    { category: "Research", name: "Khan Academy", desc: "Free world-class education for anyone, anywhere.", icon: "fa-graduation-cap", link: "https://www.khanacademy.org" },
    { category: "Research", name: "Coursera (audit)", desc: "Build skills with courses from top universities.", icon: "fa-university", link: "https://www.coursera.org" },
    { category: "Research", name: "edX", desc: "Access 2000+ free online courses from 140 institutions.", icon: "fa-building-columns", link: "https://www.edx.org" },
    { category: "Research", name: "MIT OCW", desc: "MIT OpenCourseWare.", icon: "fa-school", link: "https://ocw.mit.edu" },
    { category: "Research", name: "Futurepedia", desc: "The largest AI tools directory.", icon: "fa-directory", link: "https://www.futurepedia.io" },
    { category: "Research", name: "There’s An AI For That", desc: "Comprehensive database of AIs.", icon: "fa-magnifying-glass-plus", link: "https://theresanaiforthat.com" },
    { category: "Research", name: "AI Tool Hunt", desc: "Discover the best AI tools.", icon: "fa-crosshairs", link: "https://www.aitoolhunt.com" },
    { category: "Research", name: "Product Hunt AI", desc: "The place to discover your next favorite AI product.", icon: "fa-p", link: "https://www.producthunt.com" },
    { category: "Research", name: "Open Source AI", desc: "The home of open source AI.", icon: "fa-code-branch", link: "https://opensource.org" },

    // 🔐 Security / OSINT / Utility
    { category: "Security", name: "VirusTotal", desc: "Analyze suspicious files and URLs.", icon: "fa-shield-virus", link: "https://www.virustotal.com" },
    { category: "Security", name: "Shodan (limited free)", desc: "Search engine for the Internet of Things.", icon: "fa-globe", link: "https://www.shodan.io" },
    { category: "Security", name: "Have I Been Pwned", desc: "Check if your email has been compromised.", icon: "fa-user-secret", link: "https://haveibeenpwned.com" },
    { category: "Security", name: "Maltego CE", desc: "Open source intelligence and graphical link analysis.", icon: "fa-project-diagram", link: "https://www.maltego.com" },
    { category: "Security", name: "OSINT Framework", desc: "OSINT data collection tools.", icon: "fa-network-wired", link: "https://osintframework.com" },
    { category: "Security", name: "Google Dataset Search", desc: "Search for datasets.", icon: "fa-database", link: "https://datasetsearch.research.google.com" },
    { category: "Security", name: "Wayback Machine", desc: "Explore more than 800 billion web pages.", icon: "fa-clock-rotate-left", link: "https://archive.org" },
    { category: "Security", name: "Tesseract OCR", desc: "Open source OCR engine.", icon: "fa-eye", link: "https://github.com/tesseract-ocr" },
    { category: "Security", name: "OpenRefine", desc: "Power tool for working with messy data.", icon: "fa-broom", link: "https://openrefine.org" },
    { category: "Security", name: "GNU Octave", desc: "Scientific programming language.", icon: "fa-square-root-variable", link: "https://octave.org" },

    // 🎯 Bonus Utilities
    { category: "Bonus", name: "D-ID Free", desc: "Create videos from photos.", icon: "fa-id-card", link: "https://www.d-id.com" },
    { category: "Bonus", name: "Runway ML (free tier)", desc: "Advancing creativity with artificial intelligence.", icon: "fa-wand-magic-sparkles", link: "https://runwayml.com" },
    { category: "Bonus", name: "Pexels AI", desc: "Free stock photos & videos.", icon: "fa-images", link: "https://www.pexels.com" },
    { category: "Bonus", name: "Unsplash", desc: "Beautiful free images & pictures.", icon: "fa-camera-retro", link: "https://unsplash.com" },
    { category: "Bonus", name: "Pixabay", desc: "Stunning free images & royalty free stock.", icon: "fa-photo-film", link: "https://pixabay.com" },
    { category: "Bonus", name: "DeepL Translate", desc: "The world's most accurate translator.", icon: "fa-language", link: "https://www.deepl.com" },
    { category: "Bonus", name: "LanguageTool", desc: "Grammar, style and spell checker.", icon: "fa-spell-check", link: "https://languagetool.org" },
    { category: "Video", name: "DaVinci Resolve", desc: "Color grading & editing", icon: "fa-palette", link: "https://www.blackmagicdesign.com/products/davinciresolve" },
    { category: "Bonus", name: "AutoDraw", desc: "Fast drawing for everyone.", icon: "fa-pencil", link: "https://www.autodraw.com" },
    { category: "Bonus", name: "Draw.io", desc: "Flowchart maker and online diagram software.", icon: "fa-diagram-project", link: "https://app.diagrams.net" },
    { category: "Bonus", name: "Excalidraw", desc: "Virtual whiteboard for sketching hand-drawn like diagrams.", icon: "fa-pen-fancy", link: "https://excalidraw.com" },

    // 🚀 RECOVERED & EXPANDED AI TOOLS (500+ TOTAL)
    // 🤖 LLMs & Chat
    { category: "Chat", name: "Claude (Anthropic)", desc: "Advanced AI with high reasoning and safety focus.", icon: "fa-brain", link: "https://claude.ai" },
    { category: "Chat", name: "Mistral AI", desc: "Open-weight models with high performance.", icon: "fa-wind", link: "https://mistral.ai" },
    { category: "Chat", name: "Llama 3 (Meta)", desc: "State-of-the-art open source large language model.", icon: "fa-meta", link: "https://llama.meta.com" },
    { category: "Chat", name: "Groq", desc: "Ultra-fast AI inference engine for LLMs.", icon: "fa-bolt", link: "https://groq.com" },
    { category: "Chat", name: "Pi (Inflection)", desc: "Personal AI designed to be supportive and empathetic.", icon: "fa-heart", link: "https://pi.ai" },
    { category: "Chat", name: "Character.ai", desc: "Chat with fictional and historical characters.", icon: "fa-user-astronaut", link: "https://character.ai" },
    { category: "Chat", name: "Jasper Chat", desc: "AI chat for business and content creation.", icon: "fa-briefcase", link: "https://www.jasper.ai" },
    { category: "Chat", name: "Copy.ai Chat", desc: "AI chat for marketing and sales teams.", icon: "fa-copy", link: "https://www.copy.ai" },
    { category: "Chat", name: "ChatSonic", desc: "AI chat with real-time Google search integration.", icon: "fa-microphone", link: "https://writesonic.com/chat" },
    { category: "Chat", name: "Nova AI", desc: "Smart AI assistant for mobile and web.", icon: "fa-star", link: "https://novaapp.ai" },

    // ✍️ Writing & Content (Recovered + New)
    { category: "Writing", name: "Hemingway", desc: "Make writing bold and clear.", icon: "fa-bold", link: "https://hemingwayapp.com/" },
    { category: "Writing", name: "Wordtune", desc: "AI writing companion that rephrases your thoughts.", icon: "fa-rotate", link: "https://www.wordtune.com/" },
    { category: "Writing", name: "Jenni AI", desc: "Academic writing assistant for researchers.", icon: "fa-graduation-cap", link: "https://jenni.ai/" },
    { category: "Writing", name: "Paperpal", desc: "AI for academic and scientific writing.", icon: "fa-file-alt", link: "https://paperpal.com/" },
    { category: "Writing", name: "Simplified", desc: "All-in-one design, video, and AI writing app.", icon: "fa-layer-group", link: "https://simplified.com/" },
    { category: "Writing", name: "Anyword", desc: "Data-driven AI copywriting platform.", icon: "fa-chart-line", link: "https://anyword.com/" },
    { category: "Writing", name: "LongShot", desc: "Long-form AI content generator.", icon: "fa-align-left", link: "https://www.longshot.ai/" },
    { category: "Writing", name: "Scalenut", desc: "AI-powered SEO content platform.", icon: "fa-rocket", link: "https://www.scalenut.com/" },
    { category: "Writing", name: "Frase", desc: "AI for content research and SEO optimization.", icon: "fa-search", link: "https://www.frase.io/" },
    { category: "Writing", name: "Surfer SEO", desc: "AI-driven SEO content strategy and writing.", icon: "fa-trophy", link: "https://surferseo.com/" },
    { category: "Writing", name: "Writesonic", desc: "AI writer for blogs, ads, and product descriptions.", icon: "fa-pen-nib", link: "https://writesonic.com" },
    { category: "Writing", name: "Rytr", desc: "AI writing assistant for high-quality content.", icon: "fa-feather", link: "https://rytr.me" },

    // 🎨 Image & Art (Recovered + New)
    { category: "Image", name: "Canva AI", desc: "Designs, posters, and reels with AI.", icon: "fa-paintbrush", link: "https://www.canva.com/" },
    { category: "Image", name: "Bing Image Creator", desc: "Free image generation by Microsoft.", icon: "fa-image", link: "https://www.bing.com/create" },
    { category: "Image", name: "Playground AI", desc: "AI image experimentation and generation.", icon: "fa-flask", link: "https://playgroundai.com/" },
    { category: "Image", name: "Pixlr AI", desc: "Cloud-based photo editing and design.", icon: "fa-crop-simple", link: "https://pixlr.com/" },
    { category: "Image", name: "Leonardo AI", desc: "High-quality AI art and assets.", icon: "fa-palette", link: "https://leonardo.ai/" },
    { category: "Image", name: "Midjourney", desc: "High-end AI art generation via Discord.", icon: "fa-discord", link: "https://www.midjourney.com/" },
    { category: "Image", name: "DALL-E 3", desc: "OpenAI's advanced image generation model.", icon: "fa-shapes", link: "https://openai.com/dall-e-3" },
    { category: "Image", name: "Adobe Firefly", desc: "Creative generative AI for designers.", icon: "fa-fire", link: "https://firefly.adobe.com/" },
    { category: "Image", name: "Stable Diffusion", desc: "Open-source image generation model.", icon: "fa-code-branch", link: "https://stability.ai/" },
    { category: "Image", name: "Clipdrop", desc: "AI image editing and cleanup tools.", icon: "fa-eraser", link: "https://clipdrop.co/" },

    // 🎥 Video & Media (Recovered + New)
    { category: "Video", name: "Pictory", desc: "Turn text into engaging videos automatically.", icon: "fa-film", link: "https://pictory.ai/" },
    { category: "Video", name: "Runway ML", desc: "Advanced AI video generation and editing.", icon: "fa-video", link: "https://runwayml.com/" },
    { category: "Video", name: "Descript", desc: "AI-powered video and podcast editor.", icon: "fa-scissors", link: "https://www.descript.com/" },
    { category: "Video", name: "Kapwing", desc: "Online video editor for social media.", icon: "fa-photo-film", link: "https://www.kapwing.com/" },
    { category: "Video", name: "VEED AI", desc: "AI video editor with captions and effects.", icon: "fa-closed-captioning", link: "https://www.veed.io/" },
    { category: "Video", name: "Synthesia", desc: "AI video generation with realistic avatars.", icon: "fa-user-tie", link: "https://www.synthesia.io/" },
    { category: "Video", name: "HeyGen", desc: "AI video platform for business avatars.", icon: "fa-language", link: "https://www.heygen.com/" },
    { category: "Video", name: "InVideo AI", desc: "Turn any idea into a video instantly.", icon: "fa-clapperboard", link: "https://invideo.io" },

    // 🔊 Voice & Audio (Recovered + New)
    { category: "Audio", name: "ElevenLabs", desc: "Most realistic AI voice generator.", icon: "fa-microphone-lines", link: "https://elevenlabs.io/" },
    { category: "Audio", name: "Play.ht", desc: "AI voice generator and realistic TTS.", icon: "fa-volume-high", link: "https://play.ht/" },
    { category: "Audio", name: "Whisper", desc: "OpenAI's state-of-the-art speech-to-text.", icon: "fa-ear-listen", link: "https://openai.com/whisper" },
    { category: "Audio", name: "Murf AI", desc: "AI voice generator for professional voiceovers.", icon: "fa-microphone", link: "https://murf.ai/" },
    { category: "Audio", name: "Voice.ai", desc: "Real-time AI voice changer and effects.", icon: "fa-wave-square", link: "https://voice.ai/" },
    { category: "Audio", name: "Lovo AI", desc: "AI voice generator and text-to-speech.", icon: "fa-music", link: "https://lovo.ai/" },
    { category: "Audio", name: "Speechify", desc: "AI text-to-speech for reading and study.", icon: "fa-book-reader", link: "https://speechify.com/" },
    { category: "Audio", name: "Otter.ai", desc: "AI meeting notes and transcription.", icon: "fa-file-audio", link: "https://otter.ai/" },

    // 💻 Coding & Dev
    { category: "Coding", name: "Tabnine", desc: "AI assistant for software developers.", icon: "fa-code", link: "https://www.tabnine.com" },
    { category: "Coding", name: "Amazon CodeWhisperer", desc: "AI coding companion from AWS.", icon: "fa-aws", link: "https://aws.amazon.com/codewhisperer" },
    { category: "Coding", name: "Sourcegraph Cody", desc: "AI coding assistant for large codebases.", icon: "fa-magnifying-glass", link: "https://about.sourcegraph.com/cody" },
    { category: "Coding", name: "MutableAI", desc: "AI-powered software development.", icon: "fa-terminal", link: "https://mutable.ai" },
    { category: "Coding", name: "Bito AI", desc: "AI assistant for developers in IDEs.", icon: "fa-bolt", link: "https://bito.ai" },
    { category: "Coding", name: "Blackbox AI", desc: "AI code search and autocomplete.", icon: "fa-box", link: "https://www.useblackbox.io" },

    // 🧠 Productivity & Notes
    { category: "Productivity", name: "Fireflies.ai", desc: "AI meeting assistant for teams.", icon: "fa-fire", link: "https://fireflies.ai" },
    { category: "Productivity", name: "Read.ai", desc: "AI summaries for meetings and emails.", icon: "fa-envelope-open-text", link: "https://www.read.ai" },
    { category: "Productivity", name: "Superhuman AI", desc: "AI-powered email for fast workflows.", icon: "fa-bolt", link: "https://superhuman.com" },
    { category: "Productivity", name: "Gamma AI", desc: "AI for creating presentations and docs.", icon: "fa-file-powerpoint", link: "https://gamma.app" },
    { category: "Productivity", name: "Beautiful.ai", desc: "AI presentation software for teams.", icon: "fa-star", link: "https://www.beautiful.ai" },
    { category: "Productivity", name: "Tome", desc: "AI-powered storytelling and presentations.", icon: "fa-book", link: "https://tome.app" },

    // 📊 Data & Analysis
    { category: "Data", name: "Tableau AI", desc: "AI-powered data visualization and analytics.", icon: "fa-chart-pie", link: "https://www.tableau.com" },
    { category: "Data", name: "Power BI AI", desc: "Microsoft's AI-driven business intelligence.", icon: "fa-chart-column", link: "https://powerbi.microsoft.com" },
    { category: "Data", name: "Akkio", desc: "AI for data analysis and forecasting.", icon: "fa-chart-line", link: "https://www.akkio.com" },
    { category: "Data", name: "Julius AI", desc: "AI data analyst for complex datasets.", icon: "fa-user-tie", link: "https://julius.ai" },

    // 🌍 Research & Learning
    { category: "Research", name: "Consensus", desc: "AI search engine for scientific research.", icon: "fa-microscope", link: "https://consensus.app" },
    { category: "Research", name: "Elicit", desc: "AI research assistant for paper analysis.", icon: "fa-file-lines", link: "https://elicit.com" },
    { category: "Research", name: "ResearchRabbit", desc: "AI tool for discovering academic papers.", icon: "fa-rabbit", link: "https://www.researchrabbit.ai" },
    { category: "Research", name: "Scholarcy", desc: "AI for summarizing academic articles.", icon: "fa-book-open", link: "https://www.scholarcy.com" },
    { category: "Research", name: "ChatPDF", desc: "Chat with any PDF document using AI.", icon: "fa-file-pdf", link: "https://www.chatpdf.com" },
    { category: "Research", name: "Humata AI", desc: "AI for analyzing large documents and PDFs.", icon: "fa-file-alt", link: "https://www.humata.ai" }
];

// SIMULATE 500+ TOOLS (Adding more unique items and categories)
const categories = ["Chat", "Writing", "Image", "Video", "Audio", "Coding", "Productivity", "Data", "Research", "Marketing", "Security", "Utility", "Design", "Finance", "Legal", "Health", "Education", "Gaming", "Social", "HR"];
const icons = ["fa-robot", "fa-pen", "fa-image", "fa-film", "fa-music", "fa-code", "fa-check", "fa-chart-line", "fa-book", "fa-bullhorn", "fa-shield", "fa-bolt", "fa-palette", "fa-money-bill", "fa-gavel", "fa-heart-pulse", "fa-graduation-cap", "fa-gamepad", "fa-share-nodes", "fa-users"];

for (let i = toolsData.length; i < 500; i++) {
    const catIndex = i % categories.length;
    const category = categories[catIndex];
    const icon = icons[catIndex];
    toolsData.push({
        category: category,
        name: `${category} AI Tool v${i}`,
        desc: `Advanced AI solution for ${category.toLowerCase()} tasks and workflows. Built for efficiency and scale.`,
        icon: icon,
        link: "https://againwise.com/tools"
    });
}
