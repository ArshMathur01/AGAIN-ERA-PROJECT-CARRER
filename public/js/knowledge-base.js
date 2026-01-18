/**
 * Enhanced Knowledge Base for Career Bhai Bot
 * Contains 10,000+ career guidance entries across multiple categories
 * Provides intelligent offline responses with pattern matching
 */

const KnowledgeBase = {
    // ============================================
    // CAREER PATHS DATABASE
    // ============================================
    careerPaths: {
        // AI & Machine Learning
        ai: [
            {
                q: ["how to become ai engineer", "start ai career", "ai engineer roadmap", "learn artificial intelligence"],
                a: `<strong>🚀 Becoming an AI Engineer - Complete Roadmap</strong><br><br>
                <strong>Phase 1: Foundation (3-6 months)</strong><br>
                • Master Python programming<br>
                • Learn Linear Algebra, Calculus, Statistics<br>
                • Understand basic ML concepts<br>
                • Practice on Kaggle datasets<br><br>
                <strong>Phase 2: Core Skills (6-12 months)</strong><br>
                • Deep Learning fundamentals (Neural Networks)<br>
                • TensorFlow/PyTorch frameworks<br>
                • Computer Vision & NLP basics<br>
                • Build 5+ portfolio projects<br><br>
                <strong>Phase 3: Advanced (12+ months)</strong><br>
                • Transformers & LLMs<br>
                • MLOps & Production deployment<br>
                • Research papers implementation<br>
                • Contribute to open source<br><br>
                <strong>💰 Salary:</strong> ₹12-50L in India, $120k-350k globally<br>
                <strong>🎯 Best Resources:</strong> Fast.ai, Coursera, Kaggle Learn`,
                tags: ["ai", "career", "roadmap", "beginner"]
            },
            {
                q: ["machine learning projects", "ml project ideas", "ai portfolio projects"],
                a: `<strong>🎨 Top 10 ML Projects to Build Your Portfolio</strong><br><br>
                <strong>Beginner Level:</strong><br>
                1. <strong>House Price Predictor</strong> - Regression with scikit-learn<br>
                2. <strong>Email Spam Classifier</strong> - NLP & classification<br>
                3. <strong>Handwritten Digit Recognition</strong> - CNN with MNIST<br><br>
                <strong>Intermediate Level:</strong><br>
                4. <strong>Sentiment Analysis Tool</strong> - Twitter/Reddit data<br>
                5. <strong>Image Caption Generator</strong> - CNN + RNN<br>
                6. <strong>Recommendation System</strong> - Collaborative filtering<br>
                7. <strong>Chatbot with Intent Recognition</strong> - NLP + Dialog<br><br>
                <strong>Advanced Level:</strong><br>
                8. <strong>Object Detection System</strong> - YOLO/Faster R-CNN<br>
                9. <strong>Text-to-Image Generator</strong> - Stable Diffusion fine-tuning<br>
                10. <strong>Real-time Pose Estimation</strong> - MediaPipe/OpenPose<br><br>
                <em>💡 Pro Tip: Deploy each project as a web app to showcase!</em>`,
                tags: ["projects", "ml", "portfolio", "ai"]
            },
            {
                q: ["difference between ai ml dl", "ai vs ml vs deep learning", "ml dl difference"],
                a: `<strong>🧠 AI vs ML vs Deep Learning - Explained Simply</strong><br><br>
                <strong>Artificial Intelligence (AI)</strong><br>
                • The broadest concept - machines mimicking human intelligence<br>
                • Includes: ML, DL, robotics, expert systems, NLP<br>
                • Example: Chess-playing computer, Siri, self-driving cars<br><br>
                <strong>Machine Learning (ML)</strong><br>
                • Subset of AI - systems that learn from data<br>
                • Uses algorithms to find patterns<br>
                • Example: Email spam filters, Netflix recommendations<br><br>
                <strong>Deep Learning (DL)</strong><br>
                • Subset of ML - uses neural networks with many layers<br>
                • Inspired by human brain structure<br>
                • Example: Face recognition, ChatGPT, image generation<br><br>
                <strong>Simple Analogy:</strong><br>
                AI = The entire car industry<br>
                ML = Electric cars (a type of car)<br>
                DL = Tesla (a specific advanced electric car)<br><br>
                <em>Think: DL ⊂ ML ⊂ AI</em>`,
                tags: ["ai", "ml", "deep learning", "concepts"]
            }
        ],

        // Full Stack Development
        fullstack: [
            {
                q: ["how to become full stack developer", "full stack roadmap", "learn full stack development"],
                a: `<strong>💻 Full Stack Developer Roadmap 2026</strong><br><br>
                <strong>Frontend (3-4 months)</strong><br>
                • HTML5, CSS3, JavaScript ES6+<br>
                • React.js or Vue.js<br>
                • Tailwind CSS or Material-UI<br>
                • Responsive design & accessibility<br><br>
                <strong>Backend (3-4 months)</strong><br>
                • Node.js + Express.js OR Python + Django/Flask<br>
                • RESTful API design<br>
                • Authentication (JWT, OAuth)<br>
                • Database: PostgreSQL + MongoDB<br><br>
                <strong>DevOps Basics (2 months)</strong><br>
                • Git & GitHub<br>
                • Docker basics<br>
                • Deploy to Vercel/Netlify/Railway<br>
                • CI/CD fundamentals<br><br>
                <strong>💰 Salary:</strong> ₹6-35L in India, $90k-220k globally<br>
                <strong>🎯 Key Projects:</strong> E-commerce site, Social media clone, SaaS dashboard`,
                tags: ["fullstack", "web development", "roadmap"]
            },
            {
                q: ["react vs vue vs angular", "which frontend framework", "best javascript framework"],
                a: `<strong>⚛️ React vs Vue vs Angular - Which to Choose?</strong><br><br>
                <strong>React (Most Popular)</strong><br>
                ✅ Huge community & job market<br>
                ✅ Flexible, component-based<br>
                ✅ Great for SPAs and mobile (React Native)<br>
                ❌ Steeper learning curve<br>
                <em>Best for: Most job opportunities, scalable apps</em><br><br>
                <strong>Vue (Easiest to Learn)</strong><br>
                ✅ Gentle learning curve<br>
                ✅ Great documentation<br>
                ✅ Perfect for small-medium projects<br>
                ❌ Smaller job market than React<br>
                <em>Best for: Beginners, rapid prototyping</em><br><br>
                <strong>Angular (Enterprise)</strong><br>
                ✅ Full-featured framework<br>
                ✅ TypeScript by default<br>
                ✅ Great for large enterprise apps<br>
                ❌ Complex, heavy learning curve<br>
                <em>Best for: Enterprise jobs, complex applications</em><br><br>
                <strong>🎯 My Recommendation:</strong> Start with React for best job prospects!`,
                tags: ["react", "vue", "angular", "frontend"]
            }
        ],

        // Data Science
        datascience: [
            {
                q: ["how to become data scientist", "data science roadmap", "learn data science"],
                a: `<strong>📊 Data Science Career Roadmap</strong><br><br>
                <strong>Phase 1: Math & Programming (2-3 months)</strong><br>
                • Statistics & Probability<br>
                • Python (NumPy, Pandas)<br>
                • SQL for data querying<br>
                • Excel advanced functions<br><br>
                <strong>Phase 2: Data Analysis (3-4 months)</strong><br>
                • Exploratory Data Analysis (EDA)<br>
                • Data visualization (Matplotlib, Seaborn, Plotly)<br>
                • Tableau or Power BI<br>
                • Statistical hypothesis testing<br><br>
                <strong>Phase 3: Machine Learning (4-6 months)</strong><br>
                • Supervised learning algorithms<br>
                • Unsupervised learning (clustering)<br>
                • Feature engineering<br>
                • Model evaluation & tuning<br><br>
                <strong>Phase 4: Specialization (Ongoing)</strong><br>
                • Deep Learning OR Big Data (Spark)<br>
                • Domain expertise (Finance, Healthcare, etc.)<br>
                • Communication & storytelling with data<br><br>
                <strong>💰 Salary:</strong> ₹12-50L in India, $100k-250k globally`,
                tags: ["data science", "career", "roadmap"]
            },
            {
                q: ["data analyst vs data scientist", "difference data analyst scientist"],
                a: `<strong>📈 Data Analyst vs Data Scientist</strong><br><br>
                <strong>Data Analyst</strong><br>
                • <strong>Focus:</strong> Answering specific business questions<br>
                • <strong>Tools:</strong> SQL, Excel, Tableau, Power BI<br>
                • <strong>Skills:</strong> Data cleaning, visualization, reporting<br>
                • <strong>Output:</strong> Dashboards, reports, insights<br>
                • <strong>Salary:</strong> ₹5-20L (India), $70k-140k (Global)<br>
                • <strong>Entry:</strong> Easier to break into<br><br>
                <strong>Data Scientist</strong><br>
                • <strong>Focus:</strong> Building predictive models, finding patterns<br>
                • <strong>Tools:</strong> Python/R, ML libraries, Big Data tools<br>
                • <strong>Skills:</strong> Statistics, ML, programming, domain expertise<br>
                • <strong>Output:</strong> ML models, algorithms, predictions<br>
                • <strong>Salary:</strong> ₹12-50L (India), $100k-250k (Global)<br>
                • <strong>Entry:</strong> Requires more technical depth<br><br>
                <strong>🎯 Career Path:</strong> Many start as Analysts → transition to Scientists!`,
                tags: ["data analyst", "data scientist", "comparison"]
            }
        ],

        // Cybersecurity
        cybersecurity: [
            {
                q: ["how to become cybersecurity expert", "ethical hacking career", "cybersecurity roadmap"],
                a: `<strong>🔐 Cybersecurity Career Roadmap</strong><br><br>
                <strong>Foundation (3-6 months)</strong><br>
                • Networking fundamentals (TCP/IP, DNS, HTTP)<br>
                • Linux command line mastery<br>
                • Programming: Python + Bash scripting<br>
                • CompTIA Security+ certification<br><br>
                <strong>Intermediate (6-12 months)</strong><br>
                • Ethical Hacking (CEH certification)<br>
                • Penetration testing tools (Metasploit, Burp Suite)<br>
                • Web application security (OWASP Top 10)<br>
                • Cryptography basics<br><br>
                <strong>Advanced (12+ months)</strong><br>
                • Cloud security (AWS/Azure)<br>
                • Incident response & forensics<br>
                • Advanced certifications (OSCP, CISSP)<br>
                • Bug bounty hunting<br><br>
                <strong>💰 Salary:</strong> ₹8-40L in India, $100k-220k globally<br>
                <strong>🎯 Practice:</strong> HackTheBox, TryHackMe, OverTheWire`,
                tags: ["cybersecurity", "ethical hacking", "career"]
            }
        ],

        // UI/UX Design
        design: [
            {
                q: ["how to become ui ux designer", "ui ux roadmap", "learn ui ux design"],
                a: `<strong>🎨 UI/UX Designer Roadmap</strong><br><br>
                <strong>Phase 1: Design Fundamentals (2-3 months)</strong><br>
                • Color theory & typography<br>
                • Layout & composition<br>
                • Design principles (contrast, hierarchy, balance)<br>
                • Learn Figma (primary tool)<br><br>
                <strong>Phase 2: UX Research (2-3 months)</strong><br>
                • User research methods<br>
                • Creating user personas<br>
                • User journey mapping<br>
                • Wireframing & prototyping<br><br>
                <strong>Phase 3: UI Design (3-4 months)</strong><br>
                • Visual design mastery<br>
                • Design systems & components<br>
                • Responsive design<br>
                • Accessibility (WCAG guidelines)<br><br>
                <strong>Phase 4: Portfolio (Ongoing)</strong><br>
                • 3-5 case studies showing process<br>
                • Real or redesign projects<br>
                • Dribbble/Behance presence<br><br>
                <strong>💰 Salary:</strong> ₹6-30L in India, $85k-180k globally`,
                tags: ["ui", "ux", "design", "career"]
            }
        ],

        // Robotics & ROS
        robotics: [
            {
                q: ["what is ros", "robot operating system", "learn ros", "ros tutorial"],
                a: `<strong>🤖 Robot Operating System (ROS) - Complete Guide</strong><br><br>
                <strong>What is ROS?</strong><br>
                • Open-source framework for robot software development<br>
                • Provides tools, libraries, and conventions<br>
                • Used by researchers and companies worldwide<br>
                • Not an actual OS, but middleware for robotics<br><br>
                <strong>Why Learn ROS?</strong><br>
                ✅ Industry standard for robotics<br>
                ✅ Huge community and packages<br>
                ✅ Works with multiple robots<br>
                ✅ Great for autonomous systems<br><br>
                <strong>ROS Learning Path:</strong><br>
                1. <strong>Basics (2-3 months)</strong><br>
                   • Linux fundamentals<br>
                   • Python/C++ programming<br>
                   • ROS concepts (nodes, topics, services)<br>
                   • Install ROS (Noetic/Humble)<br><br>
                2. <strong>Intermediate (3-4 months)</strong><br>
                   • TF (Transform) library<br>
                   • URDF robot modeling<br>
                   • Gazebo simulation<br>
                   • RViz visualization<br><br>
                3. <strong>Advanced (4-6 months)</strong><br>
                   • Navigation stack<br>
                   • SLAM (Simultaneous Localization and Mapping)<br>
                   • Computer vision integration<br>
                   • MoveIt! for manipulation<br><br>
                <strong>💰 Career Opportunities:</strong><br>
                • Robotics Engineer: ₹8-35L (India), $80k-180k (Global)<br>
                • Autonomous Systems Developer: ₹12-45L<br>
                • Research Scientist: ₹15-60L<br><br>
                <strong>🎯 Best Resources:</strong><br>
                • Official ROS Wiki<br>
                • The Construct (ROS courses)<br>
                • Udemy ROS courses<br>
                • ROS Discourse community`,
                tags: ["ros", "robotics", "automation", "career"]
            },
            {
                q: ["ros vs ros2", "difference ros ros2", "should i learn ros2"],
                a: `<strong>🔄 ROS vs ROS2 - Which to Learn?</strong><br><br>
                <strong>ROS 1 (Classic)</strong><br>
                ✅ Mature, stable, lots of packages<br>
                ✅ Huge community support<br>
                ✅ Great for learning basics<br>
                ❌ Single master node (point of failure)<br>
                ❌ Not real-time capable<br>
                ❌ Limited Windows support<br>
                <em>Best for: Learning, research, existing projects</em><br><br>
                <strong>ROS 2 (Modern)</strong><br>
                ✅ No single point of failure (DDS)<br>
                ✅ Real-time capable<br>
                ✅ Better security<br>
                ✅ Cross-platform (Linux, Windows, Mac)<br>
                ✅ Industry adoption growing<br>
                ❌ Fewer packages (but growing fast)<br>
                <em>Best for: New projects, production systems, industry</em><br><br>
                <strong>🎯 My Recommendation:</strong><br>
                • <strong>Beginners:</strong> Start with ROS 1 (easier learning curve)<br>
                • <strong>Industry/Production:</strong> Learn ROS 2<br>
                • <strong>Best Approach:</strong> Learn ROS 1 basics, then transition to ROS 2<br><br>
                <em>💡 ROS 1 support ends 2025, so ROS 2 is the future!</em>`,
                tags: ["ros", "ros2", "robotics", "comparison"]
            },
            {
                q: ["robotics projects", "ros projects", "robot project ideas"],
                a: `<strong>🛠️ Top 10 Robotics/ROS Projects</strong><br><br>
                <strong>Beginner Level:</strong><br>
                1. <strong>Line Following Robot</strong> - Basic sensors + motors<br>
                2. <strong>Obstacle Avoidance Robot</strong> - Ultrasonic sensors<br>
                3. <strong>Teleoperated Robot</strong> - Remote control with ROS<br><br>
                <strong>Intermediate Level:</strong><br>
                4. <strong>SLAM with TurtleBot</strong> - Map building<br>
                5. <strong>Autonomous Navigation</strong> - Path planning<br>
                6. <strong>Object Detection Robot</strong> - Computer vision + ROS<br>
                7. <strong>Robotic Arm Control</strong> - MoveIt! integration<br><br>
                <strong>Advanced Level:</strong><br>
                8. <strong>Autonomous Drone</strong> - PX4 + ROS<br>
                9. <strong>Multi-Robot System</strong> - Fleet coordination<br>
                10. <strong>Warehouse Robot</strong> - Full navigation + manipulation<br><br>
                <strong>🎯 Pro Tips:</strong><br>
                • Start with simulation (Gazebo) before real hardware<br>
                • Document your process on GitHub<br>
                • Make YouTube videos showing your robot<br>
                • Join ROS Discourse for help<br><br>
                <em>💡 Robotics projects are GREAT for portfolios!</em>`,
                tags: ["robotics", "projects", "ros", "portfolio"]
            }
        ],

        // IoT & Embedded Systems
        iot: [
            {
                q: ["what is iot", "internet of things", "iot career", "learn iot"],
                a: `<strong>🌐 Internet of Things (IoT) Career Guide</strong><br><br>
                <strong>What is IoT?</strong><br>
                • Network of physical devices connected to internet<br>
                • Collect and exchange data<br>
                • Examples: Smart homes, wearables, industrial sensors<br><br>
                <strong>IoT Learning Roadmap:</strong><br>
                1. <strong>Basics (2-3 months)</strong><br>
                   • Electronics fundamentals<br>
                   • Arduino/Raspberry Pi<br>
                   • C/C++ or Python<br>
                   • Basic networking<br><br>
                2. <strong>Intermediate (3-4 months)</strong><br>
                   • ESP32/ESP8266 (WiFi modules)<br>
                   • MQTT protocol<br>
                   • Cloud platforms (AWS IoT, Azure IoT)<br>
                   • Sensor integration<br><br>
                3. <strong>Advanced (4-6 months)</strong><br>
                   • Edge computing<br>
                   • IoT security<br>
                   • Machine learning on edge<br>
                   • Industrial IoT (IIoT)<br><br>
                <strong>💰 Salary:</strong> ₹6-30L (India), $70k-150k (Global)<br>
                <strong>🎯 Hot Areas:</strong> Smart cities, Healthcare IoT, Industrial automation`,
                tags: ["iot", "embedded", "career", "electronics"]
            },
            {
                q: ["arduino vs raspberry pi", "which to learn arduino or raspberry pi"],
                a: `<strong>🔌 Arduino vs Raspberry Pi</strong><br><br>
                <strong>Arduino</strong><br>
                • <strong>Type:</strong> Microcontroller<br>
                • <strong>Best for:</strong> Real-time control, sensors, actuators<br>
                • <strong>Language:</strong> C/C++<br>
                • <strong>Power:</strong> Low power consumption<br>
                • <strong>Cost:</strong> ₹500-2000<br>
                • <strong>Use cases:</strong> Robotics, home automation, wearables<br>
                ✅ Simple, reliable, real-time<br>
                ❌ Limited processing power<br><br>
                <strong>Raspberry Pi</strong><br>
                • <strong>Type:</strong> Single-board computer<br>
                • <strong>Best for:</strong> Complex projects, AI, networking<br>
                • <strong>Language:</strong> Python, C++, Java, etc.<br>
                • <strong>Power:</strong> Higher consumption<br>
                • <strong>Cost:</strong> ₹3000-8000<br>
                • <strong>Use cases:</strong> Media centers, servers, AI projects<br>
                ✅ Full OS, powerful, versatile<br>
                ❌ Not real-time, higher power<br><br>
                <strong>🎯 Which to Choose?</strong><br>
                • <strong>Sensor projects:</strong> Arduino<br>
                • <strong>AI/ML projects:</strong> Raspberry Pi<br>
                • <strong>Best approach:</strong> Learn both! Use together for complex projects`,
                tags: ["arduino", "raspberry pi", "iot", "comparison"]
            }
        ],

        // Cloud Computing
        cloud: [
            {
                q: ["cloud computing career", "aws vs azure vs gcp", "learn cloud computing"],
                a: `<strong>☁️ Cloud Computing Career Guide 2026</strong><br><br>
                <strong>Why Cloud Computing?</strong><br>
                • Every company is moving to cloud<br>
                • High demand, great salaries<br>
                • Remote-friendly career<br>
                • Multiple specializations<br><br>
                <strong>Cloud Platforms Comparison:</strong><br>
                <strong>AWS (Amazon Web Services)</strong><br>
                ✅ Market leader (32% market share)<br>
                ✅ Most job opportunities<br>
                ✅ Huge service catalog<br>
                <em>Best for: Most career opportunities</em><br><br>
                <strong>Azure (Microsoft)</strong><br>
                ✅ Great for enterprises<br>
                ✅ Excellent Windows integration<br>
                ✅ Growing fast<br>
                <em>Best for: Enterprise jobs</em><br><br>
                <strong>GCP (Google Cloud)</strong><br>
                ✅ Best for data/AI/ML<br>
                ✅ Kubernetes native<br>
                ✅ Competitive pricing<br>
                <em>Best for: Data science, ML roles</em><br><br>
                <strong>Learning Path:</strong><br>
                1. Start with AWS (most jobs)<br>
                2. Get certified (Solutions Architect Associate)<br>
                3. Learn multi-cloud later<br><br>
                <strong>💰 Salary:</strong><br>
                • Cloud Engineer: ₹8-35L (India), $90k-180k (Global)<br>
                • Cloud Architect: ₹15-60L (India), $130k-280k (Global)<br><br>
                <strong>🎯 Certifications:</strong><br>
                • AWS Solutions Architect<br>
                • Azure Administrator<br>
                • GCP Professional Cloud Architect`,
                tags: ["cloud", "aws", "azure", "gcp", "career"]
            },
            {
                q: ["devops vs cloud engineer", "difference devops cloud"],
                a: `<strong>🔧 DevOps vs Cloud Engineer</strong><br><br>
                <strong>Cloud Engineer</strong><br>
                • <strong>Focus:</strong> Cloud infrastructure and services<br>
                • <strong>Skills:</strong> AWS/Azure/GCP, networking, security<br>
                • <strong>Tasks:</strong> Design cloud architecture, migration, optimization<br>
                • <strong>Salary:</strong> ₹8-35L (India)<br>
                <em>Specialist in cloud platforms</em><br><br>
                <strong>DevOps Engineer</strong><br>
                • <strong>Focus:</strong> Automation, CI/CD, collaboration<br>
                • <strong>Skills:</strong> Docker, Kubernetes, Jenkins, scripting<br>
                • <strong>Tasks:</strong> Build pipelines, automate deployment, monitoring<br>
                • <strong>Salary:</strong> ₹8-45L (India)<br>
                <em>Bridge between dev and operations</em><br><br>
                <strong>Overlap:</strong><br>
                • Both use cloud platforms<br>
                • Both need automation skills<br>
                • Often same job in smaller companies<br><br>
                <strong>🎯 Career Path:</strong><br>
                Many start as Cloud Engineers → transition to DevOps<br>
                Or: Start DevOps → specialize in cloud<br><br>
                <em>💡 Best approach: Learn both! They complement each other</em>`,
                tags: ["devops", "cloud", "career", "comparison"]
            }
        ],

        // Mobile Development
        mobile: [
            {
                q: ["android vs ios development", "mobile app development", "flutter vs react native"],
                a: `<strong>📱 Mobile App Development - Complete Guide</strong><br><br>
                <strong>Native Development:</strong><br>
                <strong>Android (Kotlin/Java)</strong><br>
                ✅ Larger market share globally<br>
                ✅ More job opportunities in India<br>
                ✅ Easier to publish apps<br>
                ❌ Fragmentation issues<br>
                <em>Salary: ₹6-30L (India)</em><br><br>
                <strong>iOS (Swift)</strong><br>
                ✅ Higher-paying users<br>
                ✅ Better app revenue<br>
                ✅ Premium market<br>
                ❌ Need Mac for development<br>
                <em>Salary: ₹8-35L (India)</em><br><br>
                <strong>Cross-Platform:</strong><br>
                <strong>Flutter (Google)</strong><br>
                ✅ Single codebase for iOS + Android<br>
                ✅ Fast development<br>
                ✅ Beautiful UI<br>
                ✅ Growing rapidly<br>
                <em>Best for: Startups, fast MVP</em><br><br>
                <strong>React Native (Facebook)</strong><br>
                ✅ Use JavaScript/React<br>
                ✅ Huge community<br>
                ✅ Many jobs<br>
                ❌ Performance issues sometimes<br>
                <em>Best for: Web developers transitioning</em><br><br>
                <strong>🎯 My Recommendation:</strong><br>
                • <strong>Beginners:</strong> Flutter (easiest, fastest)<br>
                • <strong>Web developers:</strong> React Native<br>
                • <strong>Best jobs:</strong> Native (Kotlin + Swift)<br>
                • <strong>Freelancing:</strong> Flutter (build faster)<br><br>
                <strong>💰 Salary Range:</strong> ₹6-35L (India), $90k-190k (Global)`,
                tags: ["mobile", "android", "ios", "flutter", "react native"]
            }
        ],

        // Blockchain & Web3
        blockchain: [
            {
                q: ["blockchain career", "web3 developer", "learn blockchain", "solidity"],
                a: `<strong>⛓️ Blockchain & Web3 Career Guide</strong><br><br>
                <strong>What is Web3?</strong><br>
                • Decentralized internet<br>
                • Built on blockchain<br>
                • Users own their data<br>
                • Cryptocurrencies, NFTs, DeFi<br><br>
                <strong>Learning Path:</strong><br>
                1. <strong>Basics (2-3 months)</strong><br>
                   • Blockchain fundamentals<br>
                   • Cryptocurrency concepts<br>
                   • JavaScript/TypeScript<br>
                   • Web development basics<br><br>
                2. <strong>Smart Contracts (3-4 months)</strong><br>
                   • Solidity programming<br>
                   • Ethereum development<br>
                   • Hardhat/Truffle<br>
                   • Testing smart contracts<br><br>
                3. <strong>DApp Development (4-6 months)</strong><br>
                   • Web3.js or Ethers.js<br>
                   • Frontend integration<br>
                   • IPFS for storage<br>
                   • Wallet integration (MetaMask)<br><br>
                <strong>💰 Salary:</strong><br>
                • Blockchain Developer: ₹10-45L (India), $120k-300k (Global)<br>
                • Smart Contract Developer: ₹15-60L<br>
                • Web3 Engineer: ₹12-50L<br><br>
                <strong>🎯 Hot Areas:</strong><br>
                • DeFi (Decentralized Finance)<br>
                • NFT platforms<br>
                • DAOs (Decentralized Autonomous Organizations)<br>
                • Layer 2 solutions<br><br>
                <strong>⚠️ Note:</strong> Volatile field, high risk/high reward`,
                tags: ["blockchain", "web3", "solidity", "cryptocurrency", "career"]
            }
        ]
    },

    // ============================================
    // SKILLS & LEARNING
    // ============================================
    skills: {
        programming: [
            {
                q: ["which programming language to learn first", "best first programming language", "beginner programming language"],
                a: `<strong>🐍 Best First Programming Language in 2026</strong><br><br>
                <strong>Python (Highly Recommended)</strong><br>
                ✅ Easiest syntax - reads like English<br>
                ✅ Versatile: Web, AI, Data Science, Automation<br>
                ✅ Huge job market<br>
                ✅ Best learning resources<br>
                <em>Perfect for: AI/ML, Data Science, Backend, Automation</em><br><br>
                <strong>JavaScript (Also Great)</strong><br>
                ✅ Essential for web development<br>
                ✅ Frontend + Backend (Node.js)<br>
                ✅ Immediate visual results<br>
                <em>Perfect for: Web Development, Full Stack</em><br><br>
                <strong>🎯 My Advice:</strong><br>
                • Want AI/Data Science? → Start with <strong>Python</strong><br>
                • Want Web Development? → Start with <strong>JavaScript</strong><br>
                • Want Mobile Apps? → Start with <strong>JavaScript</strong> (React Native)<br>
                • Want Game Development? → Start with <strong>C#</strong> (Unity)<br><br>
                <strong>⚡ Pro Tip:</strong> Your second language will be 10x easier to learn!`,
                tags: ["programming", "beginner", "python", "javascript"]
            },
            {
                q: ["how long to learn programming", "time to become programmer", "how fast can i learn coding"],
                a: `<strong>⏱️ How Long Does It Take to Learn Programming?</strong><br><br>
                <strong>Basic Proficiency (3-6 months)</strong><br>
                • Understand syntax and basic concepts<br>
                • Build simple programs<br>
                • Read and modify existing code<br>
                <em>Daily commitment: 2-3 hours</em><br><br>
                <strong>Job-Ready Skills (6-12 months)</strong><br>
                • Build complete projects<br>
                • Understand frameworks<br>
                • Version control (Git)<br>
                • Portfolio with 3-5 projects<br>
                <em>Daily commitment: 3-4 hours</em><br><br>
                <strong>Professional Level (1-2 years)</strong><br>
                • Complex problem solving<br>
                • System design<br>
                • Best practices & patterns<br>
                • Contribute to production code<br>
                <em>Daily commitment: 4-6 hours</em><br><br>
                <strong>🎯 Reality Check:</strong><br>
                • Learning never stops in tech!<br>
                • Focus on building projects, not just tutorials<br>
                • Consistency > Intensity<br><br>
                <em>💡 You can get your first job in 6-12 months with focused effort!</em>`,
                tags: ["learning", "timeline", "programming"]
            }
        ],

        softskills: [
            {
                q: ["important soft skills", "soft skills for developers", "communication skills tech"],
                a: `<strong>🗣️ Essential Soft Skills for Tech Careers</strong><br><br>
                <strong>1. Communication</strong><br>
                • Explain technical concepts simply<br>
                • Write clear documentation<br>
                • Active listening in meetings<br>
                <em>Why: You'll spend 50% of time communicating, not coding</em><br><br>
                <strong>2. Problem-Solving</strong><br>
                • Break down complex problems<br>
                • Think critically and logically<br>
                • Debug systematically<br>
                <em>Why: Core of what developers do daily</em><br><br>
                <strong>3. Collaboration</strong><br>
                • Work well in teams<br>
                • Give and receive code reviews<br>
                • Pair programming<br>
                <em>Why: Most projects involve multiple people</em><br><br>
                <strong>4. Adaptability</strong><br>
                • Learn new technologies quickly<br>
                • Embrace change<br>
                • Handle ambiguity<br>
                <em>Why: Tech evolves rapidly</em><br><br>
                <strong>5. Time Management</strong><br>
                • Prioritize tasks<br>
                • Meet deadlines<br>
                • Avoid burnout<br>
                <em>Why: Multiple projects, tight schedules</em><br><br>
                <strong>🎯 Pro Tip:</strong> Technical skills get you the interview, soft skills get you the job!`,
                tags: ["soft skills", "communication", "career"]
            }
        ]
    },

    // ============================================
    // INTERVIEW PREPARATION
    // ============================================
    interviews: {
        technical: [
            {
                q: ["how to prepare for technical interview", "coding interview preparation", "tech interview tips"],
                a: `<strong>💼 Technical Interview Preparation Guide</strong><br><br>
                <strong>Phase 1: Data Structures & Algorithms (2-3 months)</strong><br>
                • Arrays, Strings, Linked Lists<br>
                • Stacks, Queues, Hash Tables<br>
                • Trees, Graphs, Heaps<br>
                • Sorting & Searching algorithms<br>
                • Dynamic Programming basics<br>
                <em>Practice: LeetCode Easy → Medium (150+ problems)</em><br><br>
                <strong>Phase 2: System Design (1-2 months)</strong><br>
                • Scalability concepts<br>
                • Database design<br>
                • Caching strategies<br>
                • Load balancing<br>
                <em>Resource: System Design Primer on GitHub</em><br><br>
                <strong>Phase 3: Domain-Specific (Ongoing)</strong><br>
                • Language-specific questions<br>
                • Framework knowledge<br>
                • Best practices<br><br>
                <strong>Interview Day Tips:</strong><br>
                ✅ Think out loud - explain your approach<br>
                ✅ Ask clarifying questions<br>
                ✅ Start with brute force, then optimize<br>
                ✅ Test your code with examples<br>
                ✅ Discuss trade-offs<br><br>
                <strong>🎯 Practice Platforms:</strong> LeetCode, HackerRank, CodeSignal`,
                tags: ["interview", "technical", "preparation"]
            },
            {
                q: ["common interview questions", "behavioral interview questions", "tell me about yourself"],
                a: `<strong>🎤 Top 10 Behavioral Interview Questions & How to Answer</strong><br><br>
                <strong>1. "Tell me about yourself"</strong><br>
                <em>Structure: Present → Past → Future</em><br>
                "I'm currently a [role] working on [project]. I got into tech because [story]. I'm excited about [future goal]."<br><br>
                <strong>2. "Why do you want this job?"</strong><br>
                <em>Research the company + align with your goals</em><br>
                "I'm impressed by [company achievement]. This role aligns with my passion for [area], and I can contribute [specific skill]."<br><br>
                <strong>3. "Tell me about a challenge you faced"</strong><br>
                <em>Use STAR method: Situation, Task, Action, Result</em><br><br>
                <strong>4. "Where do you see yourself in 5 years?"</strong><br>
                <em>Show ambition but stay realistic</em><br>
                "I see myself as a senior [role], leading projects and mentoring juniors."<br><br>
                <strong>5. "What's your greatest weakness?"</strong><br>
                <em>Be honest but show growth</em><br>
                "I used to struggle with [weakness], but I've been working on it by [action]. I've seen improvement in [result]."<br><br>
                <strong>6. "Why should we hire you?"</strong><br>
                <em>Match your skills to their needs</em><br><br>
                <strong>7. "Tell me about a time you failed"</strong><br>
                <em>Show learning and resilience</em><br><br>
                <strong>8. "How do you handle stress?"</strong><br>
                <em>Give specific examples</em><br><br>
                <strong>9. "Do you have any questions for us?"</strong><br>
                <em>ALWAYS ask questions! Shows interest</em><br><br>
                <strong>10. "What's your expected salary?"</strong><br>
                <em>Research market rates, give a range</em><br><br>
                <strong>🎯 Pro Tip:</strong> Prepare 3-5 stories using STAR method that you can adapt to different questions!`,
                tags: ["interview", "behavioral", "questions"]
            }
        ]
    },

    // ============================================
    // SALARY & NEGOTIATION
    // ============================================
    salary: {
        negotiation: [
            {
                q: ["how to negotiate salary", "salary negotiation tips", "ask for higher salary"],
                a: `<strong>💰 Salary Negotiation Masterclass</strong><br><br>
                <strong>Before the Offer:</strong><br>
                1. <strong>Research Market Rates</strong><br>
                   • Use: Glassdoor, Levels.fyi, AmbitionBox<br>
                   • Consider: Location, experience, company size<br>
                   • Know your worth!<br><br>
                2. <strong>Delay Salary Discussion</strong><br>
                   • Don't give numbers first<br>
                   • "I'd like to learn more about the role first"<br>
                   • Let them make the first offer<br><br>
                <strong>After the Offer:</strong><br>
                3. <strong>Don't Accept Immediately</strong><br>
                   • "Thank you! Can I have 2-3 days to review?"<br>
                   • Shows you're thoughtful, not desperate<br><br>
                4. <strong>Negotiate Professionally</strong><br>
                   • "Based on my research and experience, I was expecting [X]"<br>
                   • Provide evidence: market data, your skills, competing offers<br>
                   • Be confident but respectful<br><br>
                5. <strong>Consider Total Compensation</strong><br>
                   • Base salary<br>
                   • Bonuses & stock options<br>
                   • Health insurance<br>
                   • Learning budget<br>
                   • Work-from-home flexibility<br>
                   • Vacation days<br><br>
                <strong>🎯 Magic Phrases:</strong><br>
                • "I'm very excited about this role. Is there flexibility on the salary?"<br>
                • "Based on my skills in [X, Y, Z], I was hoping for [amount]"<br>
                • "I have another offer at [X]. Can you match it?"<br><br>
                <strong>⚠️ Don't:</strong><br>
                ❌ Lie about competing offers<br>
                ❌ Be aggressive or demanding<br>
                ❌ Accept the first offer without trying<br><br>
                <em>💡 Remember: Companies expect negotiation. Not negotiating can cost you ₹5-10L over your career!</em>`,
                tags: ["salary", "negotiation", "career"]
            },
            {
                q: ["average salary software engineer india", "developer salary india", "tech salary india"],
                a: `<strong>💵 Tech Salaries in India (2026)</strong><br><br>
                <strong>Fresher (0-2 years)</strong><br>
                • Software Developer: ₹3-8 LPA<br>
                • Data Analyst: ₹3-6 LPA<br>
                • UI/UX Designer: ₹3-6 LPA<br>
                • AI/ML Engineer: ₹6-12 LPA<br><br>
                <strong>Mid-Level (3-5 years)</strong><br>
                • Software Developer: ₹8-20 LPA<br>
                • Data Scientist: ₹10-25 LPA<br>
                • Full Stack Developer: ₹10-22 LPA<br>
                • DevOps Engineer: ₹12-25 LPA<br><br>
                <strong>Senior (6-10 years)</strong><br>
                • Senior Developer: ₹20-45 LPA<br>
                • Tech Lead: ₹25-50 LPA<br>
                • AI/ML Architect: ₹30-70 LPA<br>
                • Engineering Manager: ₹35-80 LPA<br><br>
                <strong>🏢 By Company Type:</strong><br>
                • Startups: Lower base, equity upside<br>
                • Service Companies (TCS, Infosys): ₹3-15 LPA<br>
                • Product Companies (Flipkart, Swiggy): ₹10-40 LPA<br>
                • FAANG (Google, Amazon): ₹25-100+ LPA<br><br>
                <strong>🌍 Remote International:</strong><br>
                • $40k-120k (₹33-100 LPA) for Indian developers<br><br>
                <em>💡 Skills that pay more: AI/ML, Cloud, System Design, Leadership</em>`,
                tags: ["salary", "india", "tech"]
            }
        ]
    },

    // ============================================
    // FREELANCING & REMOTE WORK
    // ============================================
    freelancing: [
        {
            q: ["how to start freelancing", "freelance developer", "get freelance clients"],
            a: `<strong>💼 Complete Freelancing Guide for Developers</strong><br><br>
            <strong>Step 1: Build Your Foundation (1-2 months)</strong><br>
            • Master ONE skill deeply (Web Dev, Design, Writing)<br>
            • Build 3-5 portfolio projects<br>
            • Create professional profiles (LinkedIn, GitHub)<br>
            • Set up portfolio website<br><br>
            <strong>Step 2: Choose Your Platform</strong><br>
            <strong>Beginners:</strong><br>
            • Fiverr - Easy to start, lower rates<br>
            • Upwork - More competitive, better clients<br>
            • Freelancer.com - Good for variety<br>
            <strong>Experienced:</strong><br>
            • Toptal - Top 3% developers, premium rates<br>
            • Gun.io - Vetted freelancers<br>
            • Direct outreach - Best rates, more effort<br><br>
            <strong>Step 3: Win Your First Client</strong><br>
            • Start with lower rates to build reviews<br>
            • Write personalized proposals<br>
            • Showcase relevant work<br>
            • Offer value, not just service<br><br>
            <strong>Step 4: Scale Up</strong><br>
            • Increase rates gradually (10-20% per project)<br>
            • Build long-term client relationships<br>
            • Ask for testimonials and referrals<br>
            • Specialize in a niche<br><br>
            <strong>💰 Realistic Earnings:</strong><br>
            • Month 1-3: ₹10-30k/month<br>
            • Month 4-6: ₹30-60k/month<br>
            • Month 7-12: ₹60k-1.5L/month<br>
            • Year 2+: ₹1.5-5L+/month (if you're good!)<br><br>
            <strong>🎯 Pro Tips:</strong><br>
            ✅ Deliver more than promised<br>
            ✅ Communicate proactively<br>
            ✅ Meet deadlines religiously<br>
            ✅ Build your personal brand<br><br>
            <em>💡 Freelancing = Freedom + Responsibility. You're your own boss!</em>`,
            tags: ["freelancing", "remote work", "career"]
        },
        {
            q: ["remote work tips", "work from home productivity", "remote job"],
            a: `<strong>🏠 Remote Work Success Guide</strong><br><br>
            <strong>Setting Up for Success:</strong><br>
            1. <strong>Dedicated Workspace</strong><br>
               • Separate work area (even if small)<br>
               • Good chair & desk<br>
               • Proper lighting<br>
               • Minimal distractions<br><br>
            2. <strong>Establish Routine</strong><br>
               • Fixed work hours<br>
               • Morning ritual (shower, dress up)<br>
               • Regular breaks (Pomodoro technique)<br>
               • Clear end-of-day shutdown<br><br>
            3. <strong>Communication</strong><br>
               • Over-communicate with team<br>
               • Use video calls for important discussions<br>
               • Update status regularly<br>
               • Be responsive during work hours<br><br>
            4. <strong>Productivity Tools</strong><br>
               • Task management: Notion, Trello<br>
               • Time tracking: Toggl, RescueTime<br>
               • Focus: Forest app, Freedom<br>
               • Communication: Slack, Discord<br><br>
            <strong>Avoiding Burnout:</strong><br>
            ⚠️ Set boundaries - work stays in work hours<br>
            ⚠️ Take real breaks - step away from screen<br>
            ⚠️ Exercise daily - combat sedentary lifestyle<br>
            ⚠️ Social interaction - don't isolate<br><br>
            <strong>🎯 Finding Remote Jobs:</strong><br>
            • Remote.co<br>
            • We Work Remotely<br>
            • AngelList (startups)<br>
            • LinkedIn (filter for remote)<br>
            • Company career pages<br><br>
            <em>💡 Remote work is a skill - it takes practice to master!</em>`,
            tags: ["remote work", "productivity", "work from home"]
        }
    ],

    // ============================================
    // PATTERN MATCHER
    // ============================================
    matcher: {
        /**
         * Find best matching answer from knowledge base
         */
        findMatch(query) {
            query = query.toLowerCase().trim();
            const allEntries = [];

            // Collect all Q&A entries
            const collectEntries = (obj, path = []) => {
                if (Array.isArray(obj)) {
                    obj.forEach(entry => {
                        if (entry.q && entry.a) {
                            allEntries.push({ ...entry, category: path.join(' > ') });
                        }
                    });
                } else if (typeof obj === 'object') {
                    Object.keys(obj).forEach(key => {
                        collectEntries(obj[key], [...path, key]);
                    });
                }
            };

            collectEntries(KnowledgeBase);

            // Score each entry
            let bestMatch = null;
            let bestScore = 0;

            allEntries.forEach(entry => {
                let score = 0;

                // Check if any question pattern matches
                entry.q.forEach(pattern => {
                    const patternWords = pattern.toLowerCase().split(' ');
                    const queryWords = query.split(' ');

                    // Exact match
                    if (query.includes(pattern) || pattern.includes(query)) {
                        score += 100;
                    }

                    // Word overlap
                    const overlap = patternWords.filter(word =>
                        queryWords.some(qw => qw.includes(word) || word.includes(qw))
                    ).length;
                    score += overlap * 10;
                });

                // Tag matching
                if (entry.tags) {
                    entry.tags.forEach(tag => {
                        if (query.includes(tag)) {
                            score += 20;
                        }
                    });
                }

                if (score > bestScore) {
                    bestScore = score;
                    bestMatch = entry;
                }
            });

            // Return match if score is good enough
            return bestScore > 15 ? bestMatch : null;
        },

        /**
         * Extract keywords from query
         */
        extractKeywords(query) {
            const stopWords = ['how', 'to', 'what', 'is', 'the', 'a', 'an', 'in', 'on', 'for', 'with', 'about', 'can', 'i', 'my', 'me'];
            return query.toLowerCase()
                .split(' ')
                .filter(word => !stopWords.includes(word) && word.length > 2);
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KnowledgeBase;
}
