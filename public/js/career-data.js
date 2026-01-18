const careerData = [
    // --- AI & Machine Learning ---
    {
        id: 1,
        title: "Artificial Intelligence Engineer",
        category: "AI",
        overview: "AI Engineers build, test, and deploy AI models that power applications like chatbots, recommendation engines, and autonomous systems.",
        importance: "AI is transforming every industry. Engineers who can build scalable AI systems are in extreme demand.",
        skills: ["Deep Learning", "Python", "TensorFlow/PyTorch", "NLP", "Computer Vision", "MLOps"],
        roadmap: {
            beginner: "Python, Linear Algebra, Basic ML concepts",
            intermediate: "Deep Learning, CNNs/RNNs, Model Evaluation",
            advanced: "Transformers, Generative AI, Production Systems",
            expert: "Custom Architectures, Distributed Training, AI Strategy"
        },
        salary: { india: "₹12 - ₹50+ Lakhs/Year", global: "$120,000 - $350,000+/Year" }
    },
    {
        id: 2,
        title: "Machine Learning Engineer",
        category: "AI",
        overview: "ML Engineers bridge the gap between theoretical data science and production software, deploying models at scale.",
        importance: "Crucial for turning experimental models into real-world products that serve millions of users.",
        skills: ["ML Algorithms", "Python/Scala", "Data Pipelines", "Spark/Hadoop", "CI/CD", "A/B Testing"],
        roadmap: {
            beginner: "Scikit-learn, Pandas, Algorithms",
            intermediate: "Feature Engineering, Ensemble Methods, Model Serving",
            advanced: "ML Systems Design, MLOps, Real-time Inference",
            expert: "Distributed Systems, Custom Algorithms"
        },
        salary: { india: "₹15 - ₹60+ Lakhs/Year", global: "$140,000 - $350,000+/Year" }
    },
    {
        id: 3,
        title: "Data Scientist",
        category: "Data",
        overview: "Data Scientists analyze complex data to find patterns and insights that drive strategic business decisions.",
        importance: "They unlock the hidden value in data, guiding companies on what to build and how to grow.",
        skills: ["Statistics", "Python/R", "SQL", "Data Visualization", "Machine Learning", "Communication"],
        roadmap: {
            beginner: "Stats, Python, SQL, EDA",
            intermediate: "Advanced Stats, ML Algorithms, A/B Testing",
            advanced: "Causal Inference, Deep Learning, Big Data",
            expert: "Strategic Data Leadership, Research"
        },
        salary: { india: "₹12 - ₹50+ Lakhs/Year", global: "$100,000 - $250,000+/Year" }
    },
    {
        id: 4,
        title: "Deep Learning Specialist",
        category: "AI",
        overview: "Specialists in neural networks, focusing on unstructured data like images, video, and text.",
        importance: "Essential for cutting-edge AI applications like self-driving cars and medical imaging.",
        skills: ["Neural Networks", "TensorFlow/PyTorch", "Math", "GPU Optimization", "Generative Models"],
        roadmap: {
            beginner: "DL Fundamentals, Basic CNN/RNN",
            intermediate: "Advanced Architectures, Vision/NLP",
            advanced: "Transformers, GANs, Transfer Learning",
            expert: "Novel Methods, Research Implementation"
        },
        salary: { india: "₹15 - ₹70+ Lakhs/Year", global: "$140,000 - $400,000+/Year" }
    },
    {
        id: 5,
        title: "Prompt Engineer",
        category: "AI",
        overview: "Experts in designing inputs for Large Language Models (LLMs) to generate optimal outputs.",
        importance: "A new and rapidly growing field as companies adopt Generative AI tools.",
        skills: ["LLM Architecture", "Python", "Linguistics", "Problem Solving", "API Integration"],
        roadmap: {
            beginner: "Understanding LLMs, Basic Prompting",
            intermediate: "Chain-of-Thought, Few-Shot Prompting, APIs",
            advanced: "Fine-tuning, RAG (Retrieval Augmented Generation)",
            expert: "LLM System Design, Evaluation Frameworks"
        },
        salary: { india: "₹8 - ₹30+ Lakhs/Year", global: "$90,000 - $200,000+/Year" }
    },
    {
        id: 6,
        title: "NLP Engineer",
        category: "AI",
        overview: "Natural Language Processing Engineers teach computers to understand and generate human language.",
        importance: "Powers voice assistants, translation apps, and customer service bots.",
        skills: ["Linguistics", "Python", "Transformers (BERT/GPT)", "Text Processing", "Deep Learning"],
        roadmap: {
            beginner: "Text Preprocessing, NLTK/Spacy",
            intermediate: "Word Embeddings, RNNs/LSTMs",
            advanced: "Transformers, HuggingFace, LLMs",
            expert: "Multilingual Models, Custom Tokenizers"
        },
        salary: { india: "₹12 - ₹45+ Lakhs/Year", global: "$130,000 - $300,000+/Year" }
    },
    {
        id: 7,
        title: "Computer Vision Engineer",
        category: "AI",
        overview: "Engineers who enable computers to 'see' and interpret visual information from the world.",
        importance: "Critical for robotics, autonomous vehicles, and facial recognition systems.",
        skills: ["OpenCV", "Deep Learning", "Image Processing", "3D Math", "C++"],
        roadmap: {
            beginner: "Image Processing Basics, OpenCV",
            intermediate: "CNNs, Object Detection (YOLO)",
            advanced: "Segmentation, 3D Vision, SLAM",
            expert: "Real-time Edge AI, Custom Architectures"
        },
        salary: { india: "₹12 - ₹48+ Lakhs/Year", global: "$130,000 - $320,000+/Year" }
    },
    {
        id: 8,
        title: "Robotics Engineer",
        category: "Tech",
        overview: "Design and build robots and robotic systems, integrating hardware and software.",
        importance: "Automation is reshaping manufacturing, logistics, and healthcare.",
        skills: ["ROS (Robot Operating System)", "C++", "Control Systems", "Sensors", "AI/ML"],
        roadmap: {
            beginner: "Electronics, C++, Basic Mechanics",
            intermediate: "ROS, Kinematics, Sensors",
            advanced: "Path Planning, Computer Vision, SLAM",
            expert: "Swarm Robotics, Human-Robot Interaction"
        },
        salary: { india: "₹10 - ₹40+ Lakhs/Year", global: "$100,000 - $250,000+/Year" }
    },
    {
        id: 9,
        title: "AI Ethicist",
        category: "AI",
        overview: "Ensures AI systems are fair, transparent, and safe. They address bias and privacy concerns.",
        importance: "As AI becomes powerful, ethical governance is mandatory for compliance and trust.",
        skills: ["Ethics", "Policy", "Data Privacy", "Bias Detection", "Technical Understanding of AI"],
        roadmap: {
            beginner: "Philosophy, Tech Policy, Basic AI concepts",
            intermediate: "Algorithmic Bias, Privacy Laws (GDPR)",
            advanced: "AI Auditing, Governance Frameworks",
            expert: "Global AI Policy, Corporate AI Strategy"
        },
        salary: { india: "₹10 - ₹35+ Lakhs/Year", global: "$90,000 - $200,000+/Year" }
    },
    {
        id: 10,
        title: "AI Product Manager",
        category: "Product",
        overview: "Product Managers who specialize in AI-driven products, bridging the gap between business and engineering.",
        importance: "Translates complex AI capabilities into user-friendly products that solve real problems.",
        skills: ["Product Management", "AI Fundamentals", "User Experience", "Data Analysis", "Strategy"],
        roadmap: {
            beginner: "Agile, Product Lifecycle, AI Basics",
            intermediate: "Data-driven decision making, AI UX",
            advanced: "Managing AI lifecycles, Model performance metrics",
            expert: "AI Strategy, Visionary Leadership"
        },
        salary: { india: "₹15 - ₹60+ Lakhs/Year", global: "$130,000 - $300,000+/Year" }
    },

    // --- Tech & Software Engineering ---
    {
        id: 11,
        title: "Full Stack Developer",
        category: "Tech",
        overview: "Developers who can build both the client-side (frontend) and server-side (backend) of web applications.",
        importance: "Highly versatile and valuable for startups and large companies alike.",
        skills: ["JavaScript/TypeScript", "React/Vue/Angular", "Node.js/Python", "Databases", "API Design"],
        roadmap: {
            beginner: "HTML/CSS, JS, Basic Backend",
            intermediate: "React, Node.js, SQL/NoSQL",
            advanced: "Next.js, Cloud Deployment, System Design",
            expert: "Microservices, Scalable Architecture"
        },
        salary: { india: "₹6 - ₹35+ Lakhs/Year", global: "$90,000 - $220,000+/Year" }
    },
    {
        id: 12,
        title: "Frontend Developer",
        category: "Tech",
        overview: "Specialists in creating the visual and interactive part of a website or app that users see.",
        importance: "Crucial for user experience and engagement.",
        skills: ["HTML/CSS", "JavaScript", "React/Vue", "Web Performance", "UI/UX Principles"],
        roadmap: {
            beginner: "Web Basics, Responsive Design",
            intermediate: "JS Frameworks, State Management",
            advanced: "Performance Optimization, Accessibility",
            expert: "Frontend Architecture, Design Systems"
        },
        salary: { india: "₹5 - ₹30+ Lakhs/Year", global: "$80,000 - $180,000+/Year" }
    },
    {
        id: 13,
        title: "Backend Developer",
        category: "Tech",
        overview: "Developers who focus on server-side logic, databases, and application integration.",
        importance: "Ensures the application is fast, secure, and can handle data correctly.",
        skills: ["Python/Java/Go", "Databases (SQL/NoSQL)", "APIs (REST/GraphQL)", "Caching", "Security"],
        roadmap: {
            beginner: "Programming Language, Basic DBs",
            intermediate: "API Development, Auth, Caching",
            advanced: "Distributed Systems, Microservices",
            expert: "High-Scale Architecture, Cloud Native"
        },
        salary: { india: "₹6 - ₹40+ Lakhs/Year", global: "$90,000 - $200,000+/Year" }
    },
    {
        id: 14,
        title: "DevOps Engineer",
        category: "Tech",
        overview: "Engineers who bridge development and operations to automate and streamline the software delivery process.",
        importance: "Essential for continuous integration and continuous deployment (CI/CD) in modern agile teams.",
        skills: ["Linux", "Docker/Kubernetes", "CI/CD (Jenkins/GitHub Actions)", "Cloud (AWS/Azure)", "Scripting"],
        roadmap: {
            beginner: "Linux, Scripting, Git",
            intermediate: "Docker, CI/CD, Basic Cloud",
            advanced: "Kubernetes, Terraform, Monitoring",
            expert: "DevSecOps, Platform Engineering"
        },
        salary: { india: "₹8 - ₹45+ Lakhs/Year", global: "$110,000 - $250,000+/Year" }
    },
    {
        id: 15,
        title: "Cloud Architect",
        category: "Tech",
        overview: "Design and manage an organization's cloud computing strategy and infrastructure.",
        importance: "As businesses migrate to the cloud, Architects ensure scalability, security, and cost-efficiency.",
        skills: ["AWS/Azure/GCP", "Infrastructure as Code", "Networking", "Security", "System Design"],
        roadmap: {
            beginner: "Cloud Fundamentals, Networking",
            intermediate: "Associate Certifications, IaC",
            advanced: "Pro Certifications, Multi-cloud",
            expert: "Enterprise Transformation, Cost Ops"
        },
        salary: { india: "₹15 - ₹50+ Lakhs/Year", global: "$130,000 - $280,000+/Year" }
    },
    {
        id: 16,
        title: "Cybersecurity Engineer",
        category: "Cyber",
        overview: "Protect systems, networks, and data from digital attacks and unauthorized access.",
        importance: "Security is a top priority for every modern organization.",
        skills: ["Network Security", "Penetration Testing", "Cryptography", "Firewalls", "Incident Response"],
        roadmap: {
            beginner: "Networking, Linux, Security+",
            intermediate: "Ethical Hacking, Security Tools",
            advanced: "Cloud Security, CISSP, Forensics",
            expert: "Security Architecture, CISO role"
        },
        salary: { india: "₹8 - ₹40+ Lakhs/Year", global: "$100,000 - $220,000+/Year" }
    },
    {
        id: 17,
        title: "Mobile App Developer",
        category: "Tech",
        overview: "Create applications for mobile devices (iOS and Android).",
        importance: "Mobile is the primary way users access the internet.",
        skills: ["Swift (iOS)", "Kotlin (Android)", "React Native/Flutter", "Mobile UI", "APIs"],
        roadmap: {
            beginner: "Language Basics, UI Layouts",
            intermediate: "State Management, API Integration",
            advanced: "Performance, Native Modules",
            expert: "Cross-platform Architecture"
        },
        salary: { india: "₹6 - ₹35+ Lakhs/Year", global: "$90,000 - $190,000+/Year" }
    },
    {
        id: 18,
        title: "Game Developer",
        category: "Tech",
        overview: "Create video games for computers, consoles, and mobile devices.",
        importance: "A massive entertainment industry that pushes the boundaries of technology.",
        skills: ["C++/C#", "Unity/Unreal Engine", "3D Math", "Graphics Programming", "Physics"],
        roadmap: {
            beginner: "Coding Basics, Simple Games",
            intermediate: "Game Engines, 3D Graphics",
            advanced: "Multiplayer, Optimization",
            expert: "Engine Architecture, Graphics R&D"
        },
        salary: { india: "₹5 - ₹30+ Lakhs/Year", global: "$80,000 - $180,000+/Year" }
    },
    {
        id: 19,
        title: "QA Automation Engineer",
        category: "Tech",
        overview: "Write code to automatically test software, ensuring quality and preventing bugs.",
        importance: "Critical for maintaining speed and reliability in software development.",
        skills: ["Selenium/Cypress", "Python/Java/JS", "CI/CD", "Testing Frameworks", "API Testing"],
        roadmap: {
            beginner: "Manual Testing, Coding Basics",
            intermediate: "Automation Tools, Scripting",
            advanced: "Framework Design, CI Integration",
            expert: "Test Strategy, Quality Architecture"
        },
        salary: { india: "₹5 - ₹25+ Lakhs/Year", global: "$80,000 - $160,000+/Year" }
    },
    {
        id: 20,
        title: "Blockchain Developer",
        category: "Web3",
        overview: "Build decentralized applications (dApps) and smart contracts on blockchain platforms.",
        importance: "Enables secure, transparent, and tamper-proof digital transactions.",
        skills: ["Solidity/Rust", "Smart Contracts", "Web3.js", "Cryptography", "DeFi"],
        roadmap: {
            beginner: "Blockchain Basics, JS/C++",
            intermediate: "Smart Contracts, Solidity",
            advanced: "dApp Development, Security",
            expert: "Protocol Design, Zero Knowledge Proofs"
        },
        salary: { india: "₹10 - ₹45+ Lakhs/Year", global: "$120,000 - $300,000+/Year" }
    },

    // --- Data & Analytics ---
    {
        id: 21,
        title: "Data Analyst",
        category: "Data",
        overview: "Collect, process, and perform statistical analyses on data to help decision-making.",
        importance: "The entry point for data-driven organizations.",
        skills: ["SQL", "Excel", "Tableau/PowerBI", "Python/R", "Communication"],
        roadmap: {
            beginner: "Excel, Basic SQL",
            intermediate: "Visualization Tools, Python",
            advanced: "Advanced SQL, Statistical Analysis",
            expert: "Data Strategy, Predictive Analytics"
        },
        salary: { india: "₹5 - ₹20+ Lakhs/Year", global: "$70,000 - $140,000+/Year" }
    },
    {
        id: 22,
        title: "Data Engineer",
        category: "Data",
        overview: "Build and maintain the infrastructure (pipelines, databases) that allows data to be analyzed.",
        importance: "Ensures data is available, reliable, and accessible for scientists and analysts.",
        skills: ["SQL", "Python", "Big Data (Spark)", "Cloud Data Warehouses", "ETL"],
        roadmap: {
            beginner: "SQL, Python, DB Concepts",
            intermediate: "ETL Pipelines, Cloud Data Tools",
            advanced: "Big Data Frameworks, Streaming",
            expert: "Data Architecture, Data Mesh"
        },
        salary: { india: "₹8 - ₹35+ Lakhs/Year", global: "$110,000 - $220,000+/Year" }
    },
    {
        id: 23,
        title: "Business Intelligence Developer",
        category: "Data",
        overview: "Create tools and dashboards to transform data into useful business insights.",
        importance: "Helps management monitor performance and make informed choices.",
        skills: ["SQL", "PowerBI/Tableau", "Data Modeling", "ETL", "Business Acumen"],
        roadmap: {
            beginner: "SQL, Reporting Basics",
            intermediate: "Data Warehousing, BI Tools",
            advanced: "Data Modeling, DAX/M",
            expert: "Enterprise BI Strategy"
        },
        salary: { india: "₹6 - ₹25+ Lakhs/Year", global: "$90,000 - $170,000+/Year" }
    },
    {
        id: 24,
        title: "Database Administrator",
        category: "Data",
        overview: "Ensure databases run efficiently, securely, and without data loss.",
        importance: "Guardians of the organization's most critical asset: its data.",
        skills: ["SQL", "Database Tuning", "Backup/Recovery", "Security", "Cloud DBs"],
        roadmap: {
            beginner: "SQL, DB Basics",
            intermediate: "Performance Tuning, Admin",
            advanced: "High Availability, Replication",
            expert: "Cloud Migration, DB Architecture"
        },
        salary: { india: "₹6 - ₹25+ Lakhs/Year", global: "$90,000 - $160,000+/Year" }
    },

    // --- Finance & Fintech ---
    {
        id: 25,
        title: "Investment Banker",
        category: "Finance",
        overview: "Help companies raise capital and advise on mergers and acquisitions.",
        importance: "High-stakes role driving global economic activity.",
        skills: ["Financial Modeling", "Valuation", "Excel", "Accounting", "Negotiation"],
        roadmap: {
            beginner: "Accounting, Excel, Economics",
            intermediate: "Valuation, Modeling",
            advanced: "Deal Structuring, M&A",
            expert: "Client Management, Strategy"
        },
        salary: { india: "₹15 - ₹1 Crore+/Year", global: "$150,000 - $500,000+/Year" }
    },
    {
        id: 26,
        title: "Quantitative Analyst (Quant)",
        category: "Finance",
        overview: "Use math and coding to develop trading strategies and manage risk.",
        importance: "The brains behind algorithmic trading and modern hedge funds.",
        skills: ["Math/Stats", "C++/Python", "Financial Theory", "Machine Learning", "Algo Trading"],
        roadmap: {
            beginner: "Calculus, Probability, Python",
            intermediate: "Derivatives, Time Series",
            advanced: "Algo Trading, Risk Models",
            expert: "Portfolio Optimization, Research"
        },
        salary: { india: "₹20 - ₹80+ Lakhs/Year", global: "$160,000 - $450,000+/Year" }
    },
    {
        id: 27,
        title: "Fintech Product Manager",
        category: "Finance",
        overview: "Build financial technology products like payment apps, neo-banks, and trading platforms.",
        importance: "Revolutionizing how people manage and move money.",
        skills: ["Product Mgmt", "Finance Knowledge", "UX", "Regulations", "Tech Stack"],
        roadmap: {
            beginner: "Product Basics, Finance 101",
            intermediate: "User Research, Agile",
            advanced: "Growth, Compliance, API Strategy",
            expert: "Fintech Strategy, Leadership"
        },
        salary: { india: "₹15 - ₹50+ Lakhs/Year", global: "$120,000 - $250,000+/Year" }
    },
    {
        id: 28,
        title: "Actuary",
        category: "Finance",
        overview: "Analyze financial costs of risk and uncertainty using math and stats.",
        importance: "Essential for insurance and pension industries.",
        skills: ["Mathematics", "Statistics", "Risk Analysis", "Finance", "R/Python"],
        roadmap: {
            beginner: "Math/Stats Degree, Exam P/FM",
            intermediate: "Modeling, More Exams",
            advanced: "Specialization, Fellowship",
            expert: "Chief Actuary, Risk Strategy"
        },
        salary: { india: "₹8 - ₹40+ Lakhs/Year", global: "$100,000 - $250,000+/Year" }
    },
    {
        id: 29,
        title: "Venture Capital Analyst",
        category: "Finance",
        overview: "Identify and evaluate startup investment opportunities.",
        importance: "Fuels innovation by funding the next generation of companies.",
        skills: ["Market Research", "Financial Analysis", "Networking", "Tech Trends", "Due Diligence"],
        roadmap: {
            beginner: "Finance/Tech background, Networking",
            intermediate: "Deal Sourcing, Analysis",
            advanced: "Portfolio Support, Board Seats",
            expert: "Partner, Fund Management"
        },
        salary: { india: "₹10 - ₹40+ Lakhs/Year", global: "$100,000 - $300,000+/Year" }
    },
    {
        id: 30,
        title: "ESG Analyst",
        category: "Finance",
        overview: "Evaluate companies based on Environmental, Social, and Governance criteria.",
        importance: "Driving the shift towards sustainable and responsible investing.",
        skills: ["Sustainability", "Data Analysis", "Finance", "Reporting", "Research"],
        roadmap: {
            beginner: "ESG Basics, Finance",
            intermediate: "Reporting Standards, Analysis",
            advanced: "Impact Measurement, Strategy",
            expert: "Sustainable Finance Leader"
        },
        salary: { india: "₹6 - ₹25+ Lakhs/Year", global: "$80,000 - $180,000+/Year" }
    },

    // --- Design & Creative ---
    {
        id: 31,
        title: "UI/UX Designer",
        category: "Design",
        overview: "Design the look and feel (UI) and the experience (UX) of digital products.",
        importance: "Great design is a key differentiator in software success.",
        skills: ["Figma/Sketch", "User Research", "Prototyping", "Visual Design", "Interaction Design"],
        roadmap: {
            beginner: "Design Principles, Figma",
            intermediate: "User Testing, Prototyping",
            advanced: "Design Systems, Strategy",
            expert: "Design Leadership, CX"
        },
        salary: { india: "₹6 - ₹30+ Lakhs/Year", global: "$85,000 - $180,000+/Year" }
    },
    {
        id: 32,
        title: "Product Designer",
        category: "Design",
        overview: "Holistic design role focusing on the entire product lifecycle and user problems.",
        importance: "Ensures the product solves the right problems in the right way.",
        skills: ["Product Thinking", "UI/UX", "Problem Solving", "Data Analysis", "Collaboration"],
        roadmap: {
            beginner: "UI/UX Basics, Product Sense",
            intermediate: "End-to-end Design, Metrics",
            advanced: "Strategy, Mentorship",
            expert: "Head of Design"
        },
        salary: { india: "₹8 - ₹40+ Lakhs/Year", global: "$100,000 - $220,000+/Year" }
    },
    {
        id: 33,
        title: "3D Artist / Modeler",
        category: "Design",
        overview: "Create 3D models and assets for games, movies, and VR/AR.",
        importance: "Builds the immersive worlds of the metaverse and entertainment.",
        skills: ["Blender/Maya", "Texturing", "Sculpting", "Animation", "Lighting"],
        roadmap: {
            beginner: "Modeling Basics, Blender",
            intermediate: "Texturing, High-poly Sculpting",
            advanced: "Rigging, Animation, Real-time",
            expert: "Art Direction, Tech Art"
        },
        salary: { india: "₹4 - ₹20+ Lakhs/Year", global: "$60,000 - $140,000+/Year" }
    },
    {
        id: 34,
        title: "Motion Graphics Designer",
        category: "Design",
        overview: "Create animated graphics and visual effects for video and web.",
        importance: "Adds dynamism and engagement to digital content.",
        skills: ["After Effects", "Cinema 4D", "Animation Principles", "Graphic Design", "Storytelling"],
        roadmap: {
            beginner: "Graphic Design, Keyframing",
            intermediate: "After Effects, 3D Basics",
            advanced: "VFX, Character Animation",
            expert: "Creative Direction"
        },
        salary: { india: "₹4 - ₹20+ Lakhs/Year", global: "$60,000 - $130,000+/Year" }
    },

    // --- Marketing & Business ---
    {
        id: 35,
        title: "Digital Marketing Manager",
        category: "Marketing",
        overview: "Plan and execute online marketing campaigns to drive growth.",
        importance: "Essential for customer acquisition in the digital age.",
        skills: ["SEO/SEM", "Social Media", "Analytics", "Content Strategy", "Email Marketing"],
        roadmap: {
            beginner: "Marketing Basics, Social Media",
            intermediate: "SEO, PPC, Analytics",
            advanced: "Strategy, Automation, CRO",
            expert: "CMO, Growth Leadership"
        },
        salary: { india: "₹6 - ₹25+ Lakhs/Year", global: "$70,000 - $160,000+/Year" }
    },
    {
        id: 36,
        title: "Growth Hacker",
        category: "Marketing",
        overview: "Focus on rapid experimentation across marketing channels to grow the user base.",
        importance: "Key for startups needing to scale quickly.",
        skills: ["Data Analysis", "A/B Testing", "Viral Mechanics", "Coding Basics", "Creativity"],
        roadmap: {
            beginner: "Analytics, Marketing Channels",
            intermediate: "Experimentation, Funnel Opt",
            advanced: "Product-led Growth, Retention",
            expert: "Head of Growth"
        },
        salary: { india: "₹8 - ₹35+ Lakhs/Year", global: "$90,000 - $180,000+/Year" }
    },
    {
        id: 37,
        title: "Technical Writer",
        category: "Marketing",
        overview: "Create documentation, manuals, and guides for technical products.",
        importance: "Makes complex technology accessible to users and developers.",
        skills: ["Writing", "Tech Understanding", "Communication", "Documentation Tools", "Information Architecture"],
        roadmap: {
            beginner: "Writing Basics, Tech Interest",
            intermediate: "API Docs, User Guides",
            advanced: "Content Strategy, Developer Exp",
            expert: "Docs Leadership"
        },
        salary: { india: "₹5 - ₹20+ Lakhs/Year", global: "$70,000 - $140,000+/Year" }
    },
    {
        id: 38,
        title: "SEO Specialist",
        category: "Marketing",
        overview: "Optimize websites to rank higher in search engine results.",
        importance: "Drives free, organic traffic to businesses.",
        skills: ["Keyword Research", "On-page SEO", "Link Building", "Analytics", "Technical SEO"],
        roadmap: {
            beginner: "SEO Basics, Content",
            intermediate: "Technical SEO, Tools",
            advanced: "Strategy, Algorithm Updates",
            expert: "SEO Director"
        },
        salary: { india: "₹4 - ₹18+ Lakhs/Year", global: "$60,000 - $120,000+/Year" }
    },
    {
        id: 39,
        title: "Product Manager",
        category: "Product",
        overview: "Define product vision and work with teams to build what customers need.",
        importance: "The 'CEO' of the product, responsible for its success.",
        skills: ["Strategy", "Prioritization", "Communication", "Data Analysis", "User Empathy"],
        roadmap: {
            beginner: "Project Mgmt, User Stories",
            intermediate: "Roadmapping, Stakeholder Mgmt",
            advanced: "Product Strategy, Leadership",
            expert: "CPO, VP of Product"
        },
        salary: { india: "₹12 - ₹50+ Lakhs/Year", global: "$110,000 - $250,000+/Year" }
    },
    {
        id: 40,
        title: "Scrum Master",
        category: "Product",
        overview: "Facilitate agile processes and remove obstacles for development teams.",
        importance: "Ensures teams deliver value efficiently and continuously improve.",
        skills: ["Agile/Scrum", "Coaching", "Facilitation", "Conflict Resolution", "Jira"],
        roadmap: {
            beginner: "Agile Basics, Scrum Cert",
            intermediate: "Team Coaching, Kanban",
            advanced: "Scaling Agile, Transformation",
            expert: "Agile Coach, Enterprise Agile"
        },
        salary: { india: "₹8 - ₹30+ Lakhs/Year", global: "$90,000 - $160,000+/Year" }
    },
    // ... Generating more variations to reach high count ...
];

// --- Resource Mapping ---
const resourceMap = {
    "AI": [
        { name: "Coursera (AI for Everyone)", url: "https://www.coursera.org/learn/ai-for-everyone", icon: "fa-solid fa-graduation-cap" },
        { name: "Fast.ai", url: "https://www.fast.ai/", icon: "fa-solid fa-rocket" },
        { name: "Google AI", url: "https://ai.google/education/", icon: "fa-brands fa-google" },
        { name: "Kaggle Learn", url: "https://www.kaggle.com/learn", icon: "fa-brands fa-kaggle" }
    ],
    "Tech": [
        { name: "freeCodeCamp", url: "https://www.freecodecamp.org/", icon: "fa-brands fa-free-code-camp" },
        { name: "MDN Web Docs", url: "https://developer.mozilla.org/", icon: "fa-brands fa-firefox-browser" },
        { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/", icon: "fa-solid fa-code" },
        { name: "GitHub Skills", url: "https://skills.github.com/", icon: "fa-brands fa-github" }
    ],
    "Data": [
        { name: "Kaggle", url: "https://www.kaggle.com/", icon: "fa-brands fa-kaggle" },
        { name: "DataCamp (Free)", url: "https://www.datacamp.com/", icon: "fa-solid fa-database" },
        { name: "W3Schools SQL", url: "https://www.w3schools.com/sql/", icon: "fa-solid fa-table" },
        { name: "Google Data Analytics", url: "https://grow.google/certificates/data-analytics/", icon: "fa-brands fa-google" }
    ],
    "Finance": [
        { name: "Investopedia", url: "https://www.investopedia.com/", icon: "fa-solid fa-chart-line" },
        { name: "Khan Academy (Finance)", url: "https://www.khanacademy.org/economics-finance-domain", icon: "fa-solid fa-graduation-cap" },
        { name: "CFI (Free Courses)", url: "https://corporatefinanceinstitute.com/collections/", icon: "fa-solid fa-building-columns" },
        { name: "Yahoo Finance", url: "https://finance.yahoo.com/", icon: "fa-brands fa-yahoo" }
    ],
    "Design": [
        { name: "Figma Community", url: "https://www.figma.com/community", icon: "fa-brands fa-figma" },
        { name: "Dribbble", url: "https://dribbble.com/", icon: "fa-brands fa-dribbble" },
        { name: "Behance", url: "https://www.behance.net/", icon: "fa-brands fa-behance" },
        { name: "Google Fonts", url: "https://fonts.google.com/knowledge", icon: "fa-brands fa-google" }
    ],
    "Marketing": [
        { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com/digitalgarage", icon: "fa-brands fa-google" },
        { name: "HubSpot Academy", url: "https://academy.hubspot.com/", icon: "fa-solid fa-bullhorn" },
        { name: "Meta Blueprint", url: "https://www.facebook.com/business/learn", icon: "fa-brands fa-meta" },
        { name: "Moz SEO", url: "https://moz.com/learn/seo", icon: "fa-solid fa-magnifying-glass" }
    ],
    "Product": [
        { name: "Y Combinator", url: "https://www.ycombinator.com/library", icon: "fa-brands fa-y-combinator" },
        { name: "Product School", url: "https://productschool.com/resources", icon: "fa-solid fa-box-open" },
        { name: "Lenny's Newsletter", url: "https://www.lennysnewsletter.com/", icon: "fa-solid fa-envelope-open-text" }
    ],
    "Web3": [
        { name: "Ethereum.org", url: "https://ethereum.org/en/learn/", icon: "fa-brands fa-ethereum" },
        { name: "CryptoZombies", url: "https://cryptozombies.io/", icon: "fa-solid fa-gamepad" },
        { name: "Whiteboard Crypto", url: "https://www.youtube.com/c/WhiteboardCrypto", icon: "fa-brands fa-youtube" }
    ],
    "Cyber": [
        { name: "Hack The Box", url: "https://www.hackthebox.com/", icon: "fa-solid fa-box" },
        { name: "OWASP", url: "https://owasp.org/", icon: "fa-solid fa-shield-halved" },
        { name: "Cybrary", url: "https://www.cybrary.it/", icon: "fa-solid fa-user-secret" }
    ],
    "General": [
        { name: "YouTube", url: "https://www.youtube.com/", icon: "fa-brands fa-youtube" },
        { name: "HP Life", url: "https://www.life-global.org/", icon: "fa-solid fa-laptop-code" },
        { name: "edX", url: "https://www.edx.org/", icon: "fa-solid fa-university" }
    ]
};

// Helper to assign resources
function getResources(category) {
    const specific = resourceMap[category] || [];
    const general = resourceMap["General"];
    // Return a mix, prioritizing specific
    return [...specific, ...general].slice(0, 5); // Limit to 5
}

// Assign resources to initial static data
careerData.forEach(career => {
    career.resources = getResources(career.category);
});


// --- Massive Expansion Data (550+ Careers) ---
const rawCareerList = [
    // 1. AI & Data (User Suggestion: AI Engineer... Decision Scientist)
    { category: "AI", titles: ["AI Engineer", "Machine Learning Engineer", "Deep Learning Engineer", "Prompt Engineer", "AI Research Scientist", "NLP Engineer", "Computer Vision Engineer", "AI Product Manager", "AI Ethics Specialist", "AI Consultant", "Data Scientist", "Data Analyst", "Data Engineer", "Big Data Engineer", "Analytics Engineer", "Business Intelligence Analyst", "Quantitative Analyst", "Statistician", "Operations Research Analyst", "Decision Scientist"] },

    // 2. Tech & Engineering (Cloud... QA)
    { category: "Tech", titles: ["Cloud Engineer", "Cloud Architect", "Cloud Security Engineer", "DevOps Engineer", "Site Reliability Engineer", "Platform Engineer", "Infrastructure Engineer", "Software Engineer", "Backend Developer", "Frontend Developer", "Full Stack Developer", "Mobile App Developer", "Android Developer", "iOS Developer", "Game Developer", "AR Developer", "VR Developer", "XR Engineer", "Embedded Systems Engineer", "Firmware Engineer", "Systems Engineer", "Distributed Systems Engineer", "API Developer", "Low-Code Developer", "No-Code Developer", "Technical Architect", "Solutions Architect", "Software Tester", "QA Engineer", "Automation Tester", "Performance Engineer", "Build Engineer", "Release Manager", "Configuration Manager", "IT Consultant", "IT Support Engineer", "IT Operations Manager", "Network Engineer", "Network Architect", "Wireless Engineer", "Telecom Engineer", "VoIP Engineer", "Systems Administrator", "Linux Administrator", "Windows Administrator", "Database Administrator", "SQL Developer", "NoSQL Engineer", "Search Engineer", "Recommendation Systems Engineer", "AdTech Engineer", "FinTech Engineer", "HealthTech Engineer", "EdTech Engineer", "GovTech Engineer"] },

    // 3. Web3 & Blockchain
    { category: "Web3", titles: ["Blockchain Developer", "Smart Contract Developer", "Web3 Engineer", "Web3 Analyst", "Crypto Protocol Engineer", "Crypto Trader", "DeFi Analyst", "Yield Strategist", "On-Chain Analyst", "Blockchain Researcher", "Token Economist", "DAO Operator", "DAO Governance Analyst", "NFT Artist", "NFT Strategist", "Metaverse Strategist", "Virtual World Builder", "Virtual Real Estate Developer"] },

    // 4. Cybersecurity (81–130)
    { category: "Cyber", titles: ["Cybersecurity Analyst", "Security Engineer", "Security Architect", "Ethical Hacker", "Penetration Tester", "Red Team Specialist", "Blue Team Specialist", "SOC Analyst", "Threat Intelligence Analyst", "Malware Analyst", "Incident Responder", "Digital Forensics Analyst", "Cyber Crime Investigator", "Information Security Manager", "CISO", "Application Security Engineer", "Cloud Security Specialist", "Network Security Engineer", "Endpoint Security Engineer", "IAM Engineer", "GRC Analyst", "Risk Analyst", "Compliance Analyst", "Privacy Engineer", "Data Protection Officer", "Security Auditor", "Vulnerability Analyst", "Bug Bounty Hunter", "Security Researcher", "Reverse Engineer", "Cryptography Engineer", "Security Automation Engineer", "DevSecOps Engineer", "OT Security Engineer", "ICS Security Specialist", "IoT Security Engineer", "Automotive Security Engineer", "Mobile Security Analyst", "Fraud Analyst", "Cyber Law Consultant", "Cyber Insurance Analyst", "Security Trainer", "Cyber Awareness Specialist", "Dark Web Analyst", "Digital Risk Analyst", "Zero Trust Architect", "Identity Security Specialist", "Insider Threat Analyst", "AI Security Specialist", "Quantum Security Researcher"] },

    // 5. Design & Creative (131–200)
    { category: "Design", titles: ["UI Designer", "UX Designer", "Product Designer", "Interaction Designer", "Visual Designer", "Graphic Designer", "Motion Graphics Designer", "Animation Artist", "2D Animator", "3D Animator", "VFX Artist", "Game Artist", "Concept Artist", "Character Designer", "Environment Artist", "Industrial Designer", "Automobile Designer", "Fashion Designer", "Textile Designer", "Jewelry Designer", "Interior Designer", "Furniture Designer", "Exhibition Designer", "Architectural Designer", "Landscape Designer", "Urban Designer", "Sound Designer", "Music Producer", "Audio Engineer", "Video Editor", "Cinematographer", "Film Director", "Screenwriter", "Script Supervisor", "Film Editor", "Colorist", "Lighting Designer", "Broadcast Designer", "Creative Director", "Art Director", "Brand Designer", "Brand Strategist", "Logo Designer", "Packaging Designer", "Illustration Artist", "Digital Illustrator", "Comic Artist", "Manga Artist", "Generative Artist", "AI Artist", "Prompt-Based Designer", "Creative Technologist", "Media Technologist", "VR Experience Designer", "AR Experience Designer", "Metaverse Designer", "Virtual Fashion Designer", "Game Level Designer", "Narrative Designer", "UI Animator", "Design Researcher", "Design Strategist", "Accessibility Designer", "Service Designer", "Content Designer", "Copywriter", "UX Writer", "Technical Writer", "Documentation Specialist"] },

    // 6. Marketing & Sales (201–260)
    { category: "Marketing", titles: ["Digital Marketer", "Performance Marketer", "Growth Hacker", "Growth Marketer", "SEO Specialist", "SEM Specialist", "PPC Specialist", "Content Marketer", "Email Marketer", "Affiliate Marketer", "Influencer Marketing Manager", "Social Media Manager", "Community Manager", "Brand Manager", "Product Marketing Manager", "Go-To-Market Manager", "Demand Generation Manager", "Marketing Analyst", "Marketing Operations Manager", "CRM Specialist", "Marketing Automation Specialist", "Funnel Strategist", "Conversion Rate Optimizer", "Media Planner", "Media Buyer", "Advertising Strategist", "Campaign Manager", "PR Manager", "Corporate Communications Manager", "Reputation Manager", "Sales Executive", "Sales Manager", "Account Executive", "Account Manager", "Key Account Manager", "Enterprise Sales Specialist", "B2B Sales Specialist", "B2C Sales Specialist", "SaaS Sales Specialist", "SDR", "BDR", "Customer Success Manager", "Customer Experience Manager", "Retention Specialist", "Revenue Operations Manager", "Sales Operations Manager", "Channel Sales Manager", "Partnership Manager", "Alliance Manager", "Franchise Manager", "Business Development Manager", "Strategic Partnerships Lead", "Monetization Strategist", "Pricing Analyst", "Revenue Analyst", "Loyalty Program Manager", "Subscription Manager", "Growth Operations Manager", "Creator Partnerships Manager", "Influencer Manager"] },

    // 7. Business & Finance (261–330)
    { category: "Finance", titles: ["Management Consultant", "Strategy Consultant", "Operations Consultant", "Financial Consultant", "Risk Consultant", "Transformation Consultant", "Business Analyst", "Systems Analyst", "Functional Analyst", "Product Manager", "Technical Product Manager", "Program Manager", "Project Manager", "Delivery Manager", "Portfolio Manager", "Investment Banker", "Corporate Banker", "Commercial Banker", "Retail Banker", "Private Banker", "Wealth Manager", "Financial Advisor", "Investment Advisor", "Equity Research Analyst", "Credit Analyst", "Risk Analyst", "Market Analyst", "Economic Analyst", "Economist", "Actuary", "Quant Trader", "Algorithmic Trader", "Derivatives Trader", "Portfolio Analyst", "Hedge Fund Analyst", "Venture Capital Analyst", "Private Equity Analyst", "Angel Investor", "Startup Investor", "Fund Manager", "Asset Manager", "Treasury Manager", "CFO", "Financial Controller", "Management Accountant", "Cost Accountant", "Chartered Accountant", "Tax Consultant", "GST Consultant", "International Tax Advisor", "Forensic Accountant", "Internal Auditor", "External Auditor", "Compliance Officer", "Corporate Secretary", "Legal Operations Manager", "Business Operations Manager", "Strategy Manager", "Corporate Planner", "M&A Analyst", "Corporate Development Manager", "Valuation Specialist", "Pricing Strategist", "Procurement Manager", "Supply Chain Manager", "Logistics Manager", "Inventory Planner", "Vendor Manager", "Contract Manager"] },

    // 8. Science & Engineering (331–430)
    { category: "Science", titles: ["Mechanical Engineer", "Electrical Engineer", "Electronics Engineer", "Civil Engineer", "Structural Engineer", "Environmental Engineer", "Chemical Engineer", "Materials Engineer", "Nanotechnology Engineer", "Mechatronics Engineer", "Robotics Engineer", "Automation Engineer", "Control Systems Engineer", "Industrial Engineer", "Manufacturing Engineer", "Quality Engineer", "Process Engineer", "Reliability Engineer", "Safety Engineer", "Energy Engineer", "Renewable Energy Engineer", "Solar Engineer", "Wind Energy Engineer", "Battery Engineer", "EV Engineer", "Automotive Engineer", "Aerospace Engineer", "Aeronautical Engineer", "Space Systems Engineer", "Satellite Engineer", "Rocket Scientist", "Astrophysicist", "Space Mission Planner", "Space Data Analyst", "Quantum Engineer", "Quantum Computing Researcher", "Quantum Algorithm Developer", "Physicist", "Applied Physicist", "Nuclear Engineer", "Nuclear Scientist", "Climate Scientist", "Earth Scientist", "Geologist", "Geophysicist", "Oceanographer", "Meteorologist", "Environmental Scientist", "Sustainability Consultant", "ESG Analyst", "Carbon Analyst", "Climate Policy Analyst", "Climate Tech Engineer", "Green Tech Specialist", "Water Resources Engineer", "Agricultural Engineer", "Precision Agriculture Specialist", "Food Technologist", "Nutrition Scientist", "Biotechnologist", "Bioinformatics Scientist", "Computational Biologist", "Genetic Engineer", "Genomics Analyst", "Molecular Biologist", "Microbiologist", "Immunologist", "Pharmaceutical Scientist", "Drug Discovery Scientist", "Clinical Research Associate", "Medical Data Scientist", "Health Informatics Specialist", "Biomedical Engineer", "Prosthetics Engineer", "Medical Device Designer", "Radiology Technologist", "Lab Technologist", "Clinical Data Manager", "Public Health Analyst", "Epidemiologist", "Health Policy Analyst", "Sports Scientist", "Exercise Physiologist", "Biomechanics Engineer", "Cognitive Scientist", "Neuroscience Researcher", "Brain-Computer Interface Engineer", "Human Factors Engineer", "Ergonomics Specialist", "Human Performance Analyst", "AI in Healthcare Specialist", "AI in Agriculture Specialist", "AI in Climate Specialist", "AI in Law Specialist", "AI in Finance Specialist", "Research Scientist", "Applied Research Engineer", "Innovation Engineer", "R&D Engineer", "Technology Futurist"] },

    // 9. Future Work & Creator (431–550)
    { category: "Future", titles: ["Startup Founder", "Co-Founder", "Solopreneur", "Indie Hacker", "SaaS Founder", "AI Startup Operator", "Tech Entrepreneur", "Social Entrepreneur", "Climate Entrepreneur", "Edupreneur", "Creator", "Content Creator", "YouTuber", "Podcaster", "Streamer", "Blogger", "Newsletter Writer", "Ghostwriter", "Scriptwriter", "Online Course Creator", "Digital Educator", "Tech Mentor", "Career Coach", "Life Coach", "Productivity Coach", "Business Coach", "Startup Coach", "Community Builder", "Community Operator", "Online Moderator", "Discord Manager", "Creator Economy Manager", "Talent Manager", "Personal Brand Strategist", "Reputation Consultant", "Online Reputation Manager", "Digital Asset Manager", "Digital Twin Specialist", "Simulation Engineer", "Scenario Planner", "Policy Analyst", "Tech Policy Advisor", "Government Technology Advisor", "Public Policy Consultant", "International Relations Analyst", "Geopolitical Risk Analyst", "Defense Analyst", "Intelligence Analyst", "OSINT Analyst", "Strategic Foresight Analyst", "Futures Researcher", "Trend Analyst", "Cultural Analyst", "Behavioral Analyst", "Human Systems Analyst", "Ethics Consultant", "AI Ethics Consultant", "Responsible AI Specialist", "Trust & Safety Analyst", "Platform Policy Manager", "Digital Rights Advocate", "Privacy Advocate", "Cyber Law Expert", "Technology Lawyer", "IP Consultant", "Patent Analyst", "Patent Attorney", "Licensing Manager", "Standards Engineer", "Open Source Maintainer", "Open Source Program Manager", "Developer Advocate", "Technical Evangelist", "Developer Relations Engineer", "Platform Evangelist", "Startup Ecosystem Manager", "Incubator Manager", "Accelerator Program Manager", "Innovation Program Manager", "Corporate Innovation Lead", "Intrapreneur", "Change Management Consultant", "Organizational Development Specialist", "Culture Strategist", "People Analytics Specialist", "HR Tech Specialist", "Talent Intelligence Analyst", "Workforce Strategist", "Future of Work Researcher", "Remote Work Consultant", "Digital Nomad Consultant", "Global Mobility Specialist", "Expat Advisor", "International Business Advisor", "Cross-Cultural Consultant", "Language Technologist", "Localization Specialist", "Translation Technologist", "Speech Technology Specialist", "Voice AI Designer", "Conversational AI Designer", "Chatbot Designer", "AI Trainer", "Human-in-the-Loop Specialist", "Knowledge Engineer", "Intelligence Systems Designer"] }
];

// Templates for generation
const templates = {
    "AI": {
        overview: "Focuses on developing and deploying artificial intelligence systems to solve complex problems.",
        importance: "AI is the defining technology of our time, automating tasks and creating new possibilities.",
        skills: ["Python", "Machine Learning", "Deep Learning", "Data Analysis", "Problem Solving"],
        salary: { india: "₹10 - ₹50+ Lakhs/Year", global: "$100,000 - $300,000+/Year" }
    },
    "Tech": {
        overview: "Involves designing, building, and maintaining software and hardware systems.",
        importance: "Technology underpins modern society and business operations.",
        skills: ["Programming", "System Design", "Troubleshooting", "Agile", "Cloud Computing"],
        salary: { india: "₹6 - ₹35+ Lakhs/Year", global: "$80,000 - $200,000+/Year" }
    },
    "Web3": {
        overview: "Building the decentralized web using blockchain and cryptographic technologies.",
        importance: "Enabling trustless, transparent, and secure digital interactions.",
        skills: ["Blockchain", "Smart Contracts", "Cryptography", "Decentralized Systems", "Economics"],
        salary: { india: "₹12 - ₹60+ Lakhs/Year", global: "$120,000 - $350,000+/Year" }
    },
    "Cyber": {
        overview: "Protecting systems, networks, and data from digital attacks.",
        importance: "Critical for national security, business continuity, and personal privacy.",
        skills: ["Network Security", "Risk Management", "Ethical Hacking", "Compliance", "Incident Response"],
        salary: { india: "₹8 - ₹40+ Lakhs/Year", global: "$90,000 - $250,000+/Year" }
    },
    "Design": {
        overview: "Creating visual and interactive experiences that are functional and aesthetic.",
        importance: "Good design drives user engagement and product success.",
        skills: ["Visual Design", "User Experience", "Creativity", "Prototyping", "Tools (Figma/Adobe)"],
        salary: { india: "₹5 - ₹30+ Lakhs/Year", global: "$70,000 - $180,000+/Year" }
    },
    "Marketing": {
        overview: "Promoting products and services to reach and engage target audiences.",
        importance: "Essential for business growth and brand awareness.",
        skills: ["Digital Strategy", "Content Creation", "Analytics", "Communication", "Social Media"],
        salary: { india: "₹5 - ₹30+ Lakhs/Year", global: "$60,000 - $160,000+/Year" }
    },
    "Finance": {
        overview: "Managing money, investments, and financial risks for organizations or individuals.",
        importance: "The backbone of the global economy and business sustainability.",
        skills: ["Financial Analysis", "Risk Management", "Accounting", "Strategic Planning", "Excel"],
        salary: { india: "₹8 - ₹50+ Lakhs/Year", global: "$80,000 - $250,000+/Year" }
    },
    "Science": {
        overview: "Applying scientific principles to solve real-world engineering and environmental challenges.",
        importance: "Drives innovation in energy, health, space, and sustainability.",
        skills: ["Research", "Data Analysis", "Engineering Principles", "Mathematics", "Technical Writing"],
        salary: { india: "₹6 - ₹40+ Lakhs/Year", global: "$80,000 - $200,000+/Year" }
    },
    "Future": {
        overview: "Emerging roles focused on the creator economy, future tech, and new ways of working.",
        importance: "Shaping the future of how we live, work, and interact.",
        skills: ["Adaptability", "Digital Literacy", "Entrepreneurship", "Community Building", "Innovation"],
        salary: { india: "₹5 - ₹1 Crore+/Year", global: "$50,000 - $500,000+/Year" }
    }
};

function generateCareers() {
    let idCounter = 1000; // Start high to avoid conflict with manual IDs

    rawCareerList.forEach(group => {
        const category = group.category;
        const template = templates[category] || templates["Tech"]; // Fallback

        group.titles.forEach(title => {
            // Check if title already exists in manual data to avoid duplicates
            const exists = careerData.some(c => c.title.toLowerCase() === title.toLowerCase());
            if (exists) return;

            careerData.push({
                id: idCounter++,
                title: title,
                category: category,
                overview: template.overview,
                importance: template.importance,
                skills: [category + " Fundamentals", ...template.skills],
                roadmap: {
                    beginner: "Foundational Knowledge, Basic Tools",
                    intermediate: "Advanced Concepts, Real-world Projects",
                    advanced: "Specialization, Leadership",
                    expert: "Industry Innovation, Strategy"
                },
                salary: template.salary,
                resources: getResources(category)
            });
        });
    });

    console.log(`Total Careers Loaded: ${careerData.length}`);
}

// Run generation
generateCareers();





















// Ensure we export it
if (typeof module !== 'undefined') {
    module.exports = careerData;
}
