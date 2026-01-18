const examData = [
    // --- Engineering ---
    {
        id: 1,
        name: "JEE Advanced",
        category: "Engineering",
        level: "Undergraduate",
        overview: "The gateway to the prestigious Indian Institutes of Technology (IITs). Considered one of the toughest exams globally.",
        syllabus: "Physics, Chemistry, Mathematics (Class 11 & 12)",
        dates: "May/June (Annually)",
        eligibility: "Top 2.5 Lakh rank holders in JEE Main",
        link: "https://jeeadv.ac.in/"
    },
    {
        id: 2,
        name: "JEE Main",
        category: "Engineering",
        level: "Undergraduate",
        overview: "Entrance exam for NITs, IIITs, and other Centrally Funded Technical Institutes (CFTIs). Also the qualifier for JEE Advanced.",
        syllabus: "Physics, Chemistry, Mathematics (NCERT based)",
        dates: "January & April (Two Sessions)",
        eligibility: "Class 12th Pass/Appearing",
        link: "https://jeemain.nta.nic.in/"
    },
    {
        id: 3,
        name: "GATE",
        category: "Engineering",
        level: "Postgraduate",
        overview: "Graduate Aptitude Test in Engineering. Used for M.Tech admissions in IITs/IISc and recruitment in PSUs (ONGC, NTPC, etc.).",
        syllabus: "Undergraduate Engineering Subjects + General Aptitude",
        dates: "February (Annually)",
        eligibility: "Bachelor's Degree in Engineering/Technology/Architecture",
        link: "https://gate.iitk.ac.in/"
    },
    {
        id: 4,
        name: "BITSAT",
        category: "Engineering",
        level: "Undergraduate",
        overview: "Entrance exam for BITS Pilani, Goa, and Hyderabad campuses. Known for its speed and accuracy requirement.",
        syllabus: "PCM, English Proficiency, Logical Reasoning",
        dates: "May - June",
        eligibility: "Class 12th with 75% aggregate in PCM",
        link: "https://www.bitsadmission.com/"
    },

    // --- Medical ---
    {
        id: 5,
        name: "NEET UG",
        category: "Medical",
        level: "Undergraduate",
        overview: "The single entrance test for MBBS and BDS courses in India, including AIIMS and JIPMER.",
        syllabus: "Physics, Chemistry, Biology (Botany & Zoology)",
        dates: "May (Annually)",
        eligibility: "Class 12th with PCB",
        link: "https://neet.nta.nic.in/"
    },
    {
        id: 6,
        name: "NEET PG",
        category: "Medical",
        level: "Postgraduate",
        overview: "Eligibility-cum-ranking examination for admission to MD/MS/PG Diploma courses.",
        syllabus: "MBBS Curriculum",
        dates: "March/April",
        eligibility: "MBBS Degree + Internship",
        link: "https://nbe.edu.in/"
    },

    // --- Management ---
    {
        id: 7,
        name: "CAT",
        category: "Management",
        level: "Postgraduate",
        overview: "Common Admission Test for the IIMs and other top B-schools in India.",
        syllabus: "Quantitative Ability, Data Interpretation, Logical Reasoning, Verbal Ability",
        dates: "November (Last Sunday)",
        eligibility: "Bachelor's Degree with 50% marks",
        link: "https://iimcat.ac.in/"
    },
    {
        id: 8,
        name: "GMAT",
        category: "Management",
        level: "Postgraduate (Global)",
        overview: "Global MBA entrance exam accepted by over 2,300 schools worldwide.",
        syllabus: "Analytical Writing, Integrated Reasoning, Quant, Verbal",
        dates: "Year-round",
        eligibility: "Bachelor's Degree (Recommended)",
        link: "https://www.mba.com/"
    },

    // --- Civil Services & Govt ---
    {
        id: 9,
        name: "UPSC Civil Services",
        category: "Government",
        level: "Job Recruitment",
        overview: "Conducts the Civil Services Examination for recruitment to IAS, IPS, IFS, and other central services.",
        syllabus: "History, Geography, Polity, Economy, Environment, Ethics, Optional Subject",
        dates: "Prelims (May/June), Mains (September)",
        eligibility: "Bachelor's Degree",
        link: "https://upsc.gov.in/"
    },
    {
        id: 10,
        name: "SSC CGL",
        category: "Government",
        level: "Job Recruitment",
        overview: "Staff Selection Commission - Combined Graduate Level. Recruits for Group B and C posts in various ministries.",
        syllabus: "Reasoning, Awareness, Quant, English",
        dates: "Varies (Annually)",
        eligibility: "Bachelor's Degree",
        link: "https://ssc.nic.in/"
    },

    // --- Study Abroad ---
    {
        id: 11,
        name: "GRE",
        category: "Study Abroad",
        level: "Postgraduate",
        overview: "Graduate Record Examination. Required for admission to most master's programs in the US and other countries.",
        syllabus: "Verbal Reasoning, Quantitative Reasoning, Analytical Writing",
        dates: "Year-round",
        eligibility: "Bachelor's Degree",
        link: "https://www.ets.org/gre"
    },
    {
        id: 12,
        name: "IELTS / TOEFL",
        category: "Study Abroad",
        level: "Language Proficiency",
        overview: "English language proficiency tests required for study, work, and migration in English-speaking countries.",
        syllabus: "Reading, Writing, Listening, Speaking",
        dates: "Year-round",
        eligibility: "None",
        link: "https://www.ielts.org/"
    },

    // --- Law & Others ---
    {
        id: 14,
        name: "CA (Chartered Accountancy)",
        category: "Finance",
        level: "Professional",
        overview: "Administered by ICAI. One of the most respected and tough finance qualifications in India.",
        syllabus: "Accounting, Law, Taxation, Auditing, Finance",
        dates: "May & November",
        eligibility: "Class 12th (Foundation)",
        link: "https://www.icai.org/"
    },
    {
        id: 15,
        name: "CUET (UG)",
        category: "Undergraduate",
        level: "Undergraduate",
        overview: "Common University Entrance Test for admission to all Central Universities in India.",
        syllabus: "Language, Domain-specific subjects, General Test",
        dates: "May/June",
        eligibility: "Class 12th Pass",
        link: "https://cuet.samarth.ac.in/"
    },
    {
        id: 16,
        name: "SAT",
        category: "Study Abroad",
        level: "Undergraduate",
        overview: "Standardized test widely used for college admissions in the United States and other countries.",
        syllabus: "Reading, Writing and Language, Math",
        dates: "Multiple times a year",
        eligibility: "High School Students",
        link: "https://satsuite.collegeboard.org/sat"
    },
    {
        id: 17,
        name: "ACT",
        category: "Study Abroad",
        level: "Undergraduate",
        overview: "Standardized test used for college admissions in the United States.",
        syllabus: "English, Math, Reading, Science, Writing (Optional)",
        dates: "Multiple times a year",
        eligibility: "High School Students",
        link: "https://www.act.org/"
    },
    {
        id: 18,
        name: "NDA",
        category: "Government",
        level: "Undergraduate",
        overview: "National Defence Academy entrance exam for Army, Navy, and Air Force wings.",
        syllabus: "Mathematics, General Ability Test",
        dates: "April & September",
        eligibility: "Class 12th Pass (Unmarried Male/Female)",
        link: "https://upsc.gov.in/"
    },
    {
        id: 19,
        name: "XAT",
        category: "Management",
        level: "Postgraduate",
        overview: "Xavier Aptitude Test for admission to XLRI and other top B-schools.",
        syllabus: "Decision Making, Verbal and Logical Ability, Quant, GK",
        dates: "January",
        eligibility: "Bachelor's Degree",
        link: "https://xatonline.in/"
    },
    {
        id: 20,
        name: "SNAP",
        category: "Management",
        level: "Postgraduate",
        overview: "Symbiosis National Aptitude Test for admission to Symbiosis International University.",
        syllabus: "General English, Quant, Data Interpretation, Reasoning",
        dates: "December",
        eligibility: "Bachelor's Degree",
        link: "https://www.snaptest.org/"
    },
    {
        id: 21,
        name: "NMAT",
        category: "Management",
        level: "Postgraduate",
        overview: "NMAT by GMAC for admission to NMIMS and other top B-schools.",
        syllabus: "Language Skills, Quantitative Skills, Logical Reasoning",
        dates: "October - December",
        eligibility: "Bachelor's Degree",
        link: "https://www.nmat.org/"
    },
    {
        id: 22,
        name: "LSAT India",
        category: "Law",
        level: "Undergraduate/PG",
        overview: "Law School Admission Test for admission to various law schools in India.",
        syllabus: "Analytical Reasoning, Logical Reasoning, Reading Comprehension",
        dates: "January & June",
        eligibility: "Class 12th / Bachelor's Degree",
        link: "https://www.lsatindia.in/"
    },
    {
        id: 23,
        name: "NIFT Entrance Exam",
        category: "Design",
        level: "Undergraduate/PG",
        overview: "Entrance exam for National Institute of Fashion Technology.",
        syllabus: "Creative Ability Test (CAT), General Ability Test (GAT)",
        dates: "February",
        eligibility: "Class 12th / Bachelor's Degree",
        link: "https://nift.ac.in/"
    },
    {
        id: 24,
        name: "NID DAT",
        category: "Design",
        level: "Undergraduate/PG",
        overview: "National Institute of Design - Design Aptitude Test.",
        syllabus: "Studio Test, Personal Interview",
        dates: "January (Prelims)",
        eligibility: "Class 12th / Bachelor's Degree",
        link: "https://admissions.nid.edu/"
    },
    {
        id: 25,
        name: "UCEED",
        category: "Design",
        level: "Undergraduate",
        overview: "Undergraduate Common Entrance Examination for Design for IITs and IIITDM.",
        syllabus: "Visualization, Spatial Ability, Observation, Design Thinking",
        dates: "January",
        eligibility: "Class 12th Pass",
        link: "http://www.uceed.iitb.ac.in/"
    },
    {
        id: 26,
        name: "IPMAT",
        category: "Management",
        level: "Undergraduate",
        overview: "Integrated Programme in Management Aptitude Test for IIM Indore and Rohtak.",
        syllabus: "Quantitative Ability, Verbal Ability",
        dates: "May/June",
        eligibility: "Class 12th with 60% marks",
        link: "https://www.iimidr.ac.in/"
    },
    {
        id: 27,
        name: "VITEEE",
        category: "Engineering",
        level: "Undergraduate",
        overview: "VIT Engineering Entrance Examination for VIT campuses.",
        syllabus: "Physics, Chemistry, Mathematics/Biology, English, Aptitude",
        dates: "April",
        eligibility: "Class 12th with 60% in PCM/PCB",
        link: "https://viteee.vit.ac.in/"
    },
    {
        id: 28,
        name: "SRMJEEE",
        category: "Engineering",
        level: "Undergraduate",
        overview: "SRM Joint Engineering Entrance Examination for SRM IST campuses.",
        syllabus: "Physics, Chemistry, Mathematics/Biology, English, Aptitude",
        dates: "Multiple Phases (April - June)",
        eligibility: "Class 12th Pass",
        link: "https://www.srmist.edu.in/"
    },
    {
        id: 29,
        name: "MET",
        category: "Engineering",
        level: "Undergraduate",
        overview: "Manipal Entrance Test for Manipal Academy of Higher Education.",
        syllabus: "Physics, Chemistry, Mathematics, English",
        dates: "April & May",
        eligibility: "Class 12th with 50% in PCM",
        link: "https://manipal.edu/"
    },
    {
        id: 30,
        name: "MHT CET",
        category: "Engineering/Pharmacy",
        level: "Undergraduate",
        overview: "Maharashtra Common Entrance Test for admission to colleges in Maharashtra.",
        syllabus: "Physics, Chemistry, Mathematics/Biology (HSC Syllabus)",
        dates: "May",
        eligibility: "Class 12th Pass",
        link: "https://cetcell.mahacet.org/"
    },
    {
        id: 31,
        name: "COMEDK UGET",
        category: "Engineering",
        level: "Undergraduate",
        overview: "Consortium of Medical, Engineering and Dental Colleges of Karnataka.",
        syllabus: "Physics, Chemistry, Mathematics",
        dates: "May",
        eligibility: "Class 12th with 45% in PCM",
        link: "https://www.comedk.org/"
    },
    {
        id: 32,
        name: "KCET",
        category: "Engineering/Pharmacy",
        level: "Undergraduate",
        overview: "Karnataka Common Entrance Test for admission to colleges in Karnataka.",
        syllabus: "Physics, Chemistry, Mathematics/Biology",
        dates: "April",
        eligibility: "Class 12th Pass",
        link: "https://kea.kar.nic.in/"
    },
    {
        id: 33,
        name: "WBJEE",
        category: "Engineering",
        level: "Undergraduate",
        overview: "West Bengal Joint Entrance Examination for admission to colleges in West Bengal.",
        syllabus: "Mathematics, Physics, Chemistry",
        dates: "April",
        eligibility: "Class 12th Pass",
        link: "https://wbjeeb.nic.in/"
    },
    {
        id: 34,
        name: "KEAM",
        category: "Engineering/Pharmacy",
        level: "Undergraduate",
        overview: "Kerala Engineering Architecture Medical Entrance Exam.",
        syllabus: "Physics, Chemistry, Mathematics",
        dates: "May/June",
        eligibility: "Class 12th Pass",
        link: "https://cee.kerala.gov.in/"
    },
    {
        id: 35,
        name: "ICAR AIEEA",
        category: "Agriculture",
        level: "Undergraduate/PG",
        overview: "All India Entrance Examination for Admission to agricultural universities.",
        syllabus: "Physics, Chemistry, Biology/Mathematics/Agriculture",
        dates: "May/June",
        eligibility: "Class 12th Pass",
        link: "https://icar.nta.nic.in/"
    },
    {
        id: 36,
        name: "NEST",
        category: "Science",
        level: "Undergraduate",
        overview: "National Entrance Screening Test for admission to NISER and UM-DAE CEBS.",
        syllabus: "Biology, Chemistry, Mathematics, Physics",
        dates: "June",
        eligibility: "Class 12th with 60% marks",
        link: "https://www.nestexam.in/"
    },
    {
        id: 37,
        name: "TISSNET",
        category: "Social Sciences",
        level: "Postgraduate",
        overview: "Tata Institute of Social Sciences National Entrance Test.",
        syllabus: "English Proficiency, Mathematical Reasoning, General Awareness",
        dates: "February",
        eligibility: "Bachelor's Degree",
        link: "https://admissions.tiss.edu/"
    },
    {
        id: 38,
        name: "MICAT",
        category: "Management",
        level: "Postgraduate",
        overview: "MICA Admission Test for PGDM-C and PGDM programs.",
        syllabus: "Psychometric Test, Descriptive Test, Verbal, Quant, GA, Divergent Thinking",
        dates: "December & February",
        eligibility: "Bachelor's Degree",
        link: "https://www.mica.ac.in/"
    },
    {
        id: 39,
        name: "IIFT Entrance Exam",
        category: "Management",
        level: "Postgraduate",
        overview: "Indian Institute of Foreign Trade entrance exam for MBA (IB).",
        syllabus: "English, Quant, Logical Reasoning, Data Interpretation, GK",
        dates: "December",
        eligibility: "Bachelor's Degree",
        link: "https://iift.nta.nic.in/"
    },
    {
        id: 40,
        name: "NCHMCT JEE",
        category: "Hotel Management",
        level: "Undergraduate",
        overview: "National Council for Hotel Management Joint Entrance Examination.",
        syllabus: "Numerical Ability, Reasoning, English, General Awareness, Service Sector Aptitude",
        dates: "May",
        eligibility: "Class 12th Pass",
        link: "https://nchmjee.nta.nic.in/"
    },
    {
        id: 41,
        name: "NATA",
        category: "Architecture",
        level: "Undergraduate",
        overview: "National Aptitude Test in Architecture for B.Arch admissions.",
        syllabus: "Drawing, Observation, Aesthetic Sensitivity, Mathematics",
        dates: "Multiple Phases (April - July)",
        eligibility: "Class 12th with PCM",
        link: "https://www.nata.in/"
    },
    {
        id: 42,
        name: "CS (Company Secretary)",
        category: "Law/Finance",
        level: "Professional",
        overview: "Administered by ICSI. Professional course for corporate governance and law.",
        syllabus: "Business Environment, Law, Management, Accounting, Auditing",
        dates: "June & December",
        eligibility: "Class 12th (CSEET)",
        link: "https://www.icsi.edu/"
    },
    {
        id: 43,
        name: "CMA (Cost Accountant)",
        category: "Finance",
        level: "Professional",
        overview: "Administered by ICAI (formerly ICWAI). Focuses on cost and management accounting.",
        syllabus: "Accounting, Law, Taxation, Costing, Management",
        dates: "June & December",
        eligibility: "Class 12th (Foundation)",
        link: "https://icmai.in/"
    },
    {
        id: 44,
        name: "CFA",
        category: "Finance",
        level: "Professional (Global)",
        overview: "Chartered Financial Analyst. Globally recognized investment management credential.",
        syllabus: "Ethics, Quant, Economics, Financial Reporting, Equity, Fixed Income",
        dates: "Multiple times a year",
        eligibility: "Bachelor's Degree / Final Year Student",
        link: "https://www.cfainstitute.org/"
    },
    {
        id: 45,
        name: "FRM",
        category: "Finance",
        level: "Professional (Global)",
        overview: "Financial Risk Manager. Global standard for financial risk professionals.",
        syllabus: "Risk Management, Quant, Financial Markets, Valuation",
        dates: "May, August, November",
        eligibility: "None (Professional Experience for Certification)",
        link: "https://www.garp.org/"
    },
    {
        id: 46,
        name: "ACET",
        category: "Finance",
        level: "Professional",
        overview: "Actuarial Common Entrance Test for becoming an Actuary in India.",
        syllabus: "Mathematics, Statistics, Data Interpretation, English, Logic",
        dates: "Multiple times a year",
        eligibility: "Class 12th Pass",
        link: "http://www.actuariesindia.org/"
    },
    {
        id: 47,
        name: "NTSE",
        category: "Scholarship",
        level: "School (Class 10)",
        overview: "National Talent Search Examination. Prestigious scholarship program in India.",
        syllabus: "Mental Ability Test (MAT), Scholastic Aptitude Test (SAT)",
        dates: "Stage 1 (Nov), Stage 2 (May)",
        eligibility: "Class 10th Students",
        link: "https://ncert.nic.in/national-talent-examination.php"
    },
    {
        id: 48,
        name: "KVPY",
        category: "Scholarship",
        level: "School/Undergraduate",
        overview: "Kishore Vaigyanik Protsahan Yojana. Encourages students to take up research careers in basic sciences.",
        syllabus: "Physics, Chemistry, Mathematics, Biology",
        dates: "November",
        eligibility: "Class 11th, 12th, 1st Year UG",
        link: "http://www.kvpy.iisc.ernet.in/"
    },
    {
        id: 49,
        name: "IMO (Math Olympiad)",
        category: "Olympiad",
        level: "School",
        overview: "International Mathematical Olympiad. The premier world math competition for high school students.",
        syllabus: "Number Theory, Combinatorics, Geometry, Algebra",
        dates: "July (Global Finale)",
        eligibility: "School Students (via National Rounds)",
        link: "https://www.imo-official.org/"
    },
    {
        id: 50,
        name: "IPhO (Physics Olympiad)",
        category: "Olympiad",
        level: "School",
        overview: "International Physics Olympiad. Annual competition for high school students.",
        syllabus: "Theoretical & Experimental Physics",
        dates: "July (Global Finale)",
        eligibility: "School Students (via National Rounds)",
        link: "https://www.ipho-new.org/"
    },
    {
        id: 51,
        name: "IChO (Chemistry Olympiad)",
        category: "Olympiad",
        level: "School",
        overview: "International Chemistry Olympiad. Competition for the world's most talented chemistry students.",
        syllabus: "Theoretical & Practical Chemistry",
        dates: "July (Global Finale)",
        eligibility: "School Students (via National Rounds)",
        link: "https://www.icho.sk/"
    },
    {
        id: 52,
        name: "IOI (Informatics Olympiad)",
        category: "Olympiad",
        level: "School",
        overview: "International Olympiad in Informatics. One of the most prestigious computer science competitions in the world.",
        syllabus: "Algorithms, Data Structures, Problem Solving",
        dates: "August/September",
        eligibility: "School Students (via National Rounds)",
        link: "https://ioinformatics.org/"
    },
    {
        id: 53,
        name: "IB Diploma Exams",
        category: "Study Abroad",
        level: "High School",
        overview: "International Baccalaureate Diploma Programme exams for students aged 16-19.",
        syllabus: "6 Subject Groups + TOK, EE, CAS",
        dates: "May & November",
        eligibility: "IB Diploma Students",
        link: "https://www.ibo.org/"
    },
    {
        id: 54,
        name: "GCE A-Levels",
        category: "Study Abroad",
        level: "High School",
        overview: "General Certificate of Education Advanced Level. Standard UK school-leaving qualification.",
        syllabus: "Subject-specific (Cambridge/Edexcel)",
        dates: "May/June & Oct/Nov",
        eligibility: "High School Students",
        link: "https://www.cambridgeinternational.org/"
    },
    {
        id: 55,
        name: "MCAT",
        category: "Medical",
        level: "Postgraduate (Global)",
        overview: "Medical College Admission Test for admission to medical schools in the US, Canada, and others.",
        syllabus: "Biology, Physics, Psychology, Critical Analysis",
        dates: "Multiple times a year",
        eligibility: "Prospective Medical Students",
        link: "https://students-residents.aamc.org/taking-mcat-exam/taking-mcat-exam"
    },
    {
        id: 56,
        name: "LSAT (Global)",
        category: "Law",
        level: "Postgraduate (Global)",
        overview: "Law School Admission Test for admission to law schools in the US, Canada, and other countries.",
        syllabus: "Logical Reasoning, Analytical Reasoning, Reading Comprehension",
        dates: "Multiple times a year",
        eligibility: "Prospective Law Students",
        link: "https://www.lsac.org/lsat"
    },
    {
        id: 57,
        name: "DUET",
        category: "Undergraduate/PG",
        level: "University",
        overview: "Delhi University Entrance Test for various UG and PG courses (now largely under CUET).",
        syllabus: "Course-specific",
        dates: "Varies",
        eligibility: "Class 12th / Bachelor's Degree",
        link: "http://www.du.ac.in/"
    },
    {
        id: 58,
        name: "JNVST",
        category: "School",
        level: "Class 6 & 9",
        overview: "Jawahar Navodaya Vidyalaya Selection Test for admission to JNVs.",
        syllabus: "Mental Ability, Arithmetic, Language",
        dates: "January/April",
        eligibility: "Class 5th / 8th Students",
        link: "https://navodaya.gov.in/"
    },
    {
        id: 59,
        name: "Sainik School Entrance",
        category: "School",
        level: "Class 6 & 9",
        overview: "All India Sainik Schools Entrance Examination (AISSEE).",
        syllabus: "Mathematics, GK, Language, Intelligence",
        dates: "January",
        eligibility: "Class 5th / 8th Students",
        link: "https://aissee.nta.nic.in/"
    },
    {
        id: 60,
        name: "Kishore Vaigyanik Protsahan Yojana (KVPY)",
        category: "Science",
        level: "School/UG",
        overview: "Fellowship program to encourage students to take up research in basic sciences.",
        syllabus: "Science and Mathematics",
        dates: "November",
        eligibility: "Class 11, 12, 1st year UG",
        link: "http://kvpy.iisc.ernet.in/"
    }
];
