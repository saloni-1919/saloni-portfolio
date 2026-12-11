/* ===== All portfolio text lives here. Edit this file to change wording, skills, links. ===== */
window.SITE = {
  github: "saloni-1919",
  linkedin: "https://www.linkedin.com/in/saloninathani",
  email: "saloninathani19@gmail.com",
  tableau: "https://public.tableau.com/app/profile/saloni.nathani/vizzes",
  videoBreakMs: 10000,   // pause between video replays (10 seconds)

  stats: [
    { n: 4.0, d: 1, label: "GPA · MS in Information Systems" },
    { n: 15, d: 0, label: "Professional Credentials" },
    { n: 3, d: 0, label: "Research publications" }
  ],

  /* Featured projects on the home page. Put the exact repo name in `repo` to link straight to it;
     without it the card links to a GitHub search inside your profile. */
  projects: [
    { title: "KPI Decision Agent", kind: "Reinforcement learning", genre: "ai", repo: "",
      text: "A Deep Q-Network in PyTorch that learns business decisions in a simulated KPI-driven environment. Trained across 1,000+ episodes and compared against rule-based strategies.",
      tags: ["Python", "PyTorch", "DQN"], icon: "pytorch", search: "kpi", emoji: "🎯" },
    { title: "Real-Time Web Trend Intelligence", kind: "Data engineering", genre: "data", repo: "",
      text: "A Python pipeline that collects live web data with BeautifulSoup and Pandas, runs text and frequency analysis, and visualises how trending topics change over time.",
      tags: ["Python", "BeautifulSoup", "Pandas"], icon: "pandas", search: "trend", emoji: "📈" },
    { title: "Text Classification & Sentiment API", kind: "NLP · Backend", genre: "ai", repo: "",
      text: "End-to-end NLP with NLTK and spaCy: clean, vectorize, train and tune classifiers, then serve real-time predictions through a Flask REST API.",
      tags: ["NLTK", "spaCy", "Flask", "REST"], icon: "flask", search: "sentiment", emoji: "💬" },
    { title: "BioSum Reliable", kind: "Biomedical NLP", genre: "ai", repo: "",
      text: "Evidence-backed biomedical summarization combining extractive NLP, entity recognition and transformer-based abstractive generation.",
      tags: ["Python", "FastAPI", "Transformers"], icon: "fastapi", search: "biosum", emoji: "🧬" }
  ],

  /* Genres for the "all projects" page. `match` words are checked against repo name, description, topics, language. */
  genres: [
    { id: "ai", name: "AI, ML & Agents", blurb: "Models, autonomous agents and NLP.", g: "linear-gradient(135deg,#8c5cad,#c5a3e6)", icon: "pytorch", emoji: "🧠",
      noun: "AI / machine-learning project",
      match: ["ai", "ml", "nlp", "llm", "rag", "agent", "agents", "chatbot", "gpt", "neural", "deep", "learning", "machine", "reinforcement", "dqn", "pytorch", "tensorflow", "keras", "sklearn", "scikit", "transformers", "spacy", "nltk", "classification", "sentiment", "prediction", "predict", "recommendation", "vision", "opencv", "yolo", "detection", "gesture", "sign", "speech", "autonomous", "openai", "langchain", "model", "summarization", "biosum", "kpi"] },
    { id: "data", name: "Data Engineering & Scraping", blurb: "Pipelines, ETL, scraping and automation.", g: "linear-gradient(135deg,#4f7fb8,#b1e5f9)", icon: "python", emoji: "🔄",
      noun: "data-engineering project",
      match: ["etl", "pipeline", "pipelines", "scrape", "scraping", "scraper", "scrapping", "crawler", "airflow", "spark", "pyspark", "ingestion", "warehouse", "sql", "database", "api", "apis", "automation", "bs4", "beautifulsoup", "selenium", "scrapy", "requests", "hacker", "news", "trend", "trends", "kafka", "dbt", "cleaning", "xlsxwriter", "pandas"] },
    { id: "analytics", name: "Analytics & Dashboards", blurb: "Insights people can act on.", g: "linear-gradient(135deg,#35213f,#8c5cad)", icon: "tableau", emoji: "📊",
      noun: "analytics project",
      match: ["dashboard", "dashboards", "tableau", "powerbi", "looker", "analysis", "analytics", "eda", "visualization", "visualisation", "plotly", "matplotlib", "seaborn", "forecast", "forecasting", "report", "reports", "excel", "insights", "statistics"] },
    { id: "apps", name: "Apps & Full-Stack", blurb: "Products with real users in mind.", g: "linear-gradient(135deg,#d9669a,#ffb3d9)", icon: "react", emoji: "📱",
      noun: "application",
      match: ["app", "apps", "application", "tracker", "todo", "task", "manager", "management", "booking", "flight", "flightly", "social", "foodie", "foodiegram", "blog", "chat", "ecommerce", "shop", "store", "calculator", "tool", "utility", "firebase", "mobile", "android", "ios", "expo", "native", "fullstack", "mern", "django", "express", "node", "backend", "crud"] },
    { id: "web", name: "Web & Front-End", blurb: "Interfaces, sites and visual experiments.", g: "linear-gradient(135deg,#315f4b,#83b78c)", icon: "html5", emoji: "🌐",
      noun: "front-end web project",
      match: ["web", "website", "html", "css", "react", "next", "nextjs", "vue", "angular", "frontend", "landing", "portfolio", "tailwind", "bootstrap", "javascript", "typescript", "responsive", "ui", "ux", "fewd", "figma", "three", "gsap"] },
    { id: "games", name: "Games & Fun", blurb: "Playful builds that teach me something.", g: "linear-gradient(135deg,#f2a65a,#ffd166)", icon: "javascript", emoji: "🎮",
      noun: "game",
      match: ["game", "games", "gaming", "memory", "memorygame", "quiz", "puzzle", "snake", "tictactoe", "hangman", "wordle", "chess", "pong", "arcade", "flappy", "trivia", "dice", "fun"] },
    { id: "other", name: "More experiments", blurb: "Everything else I've tried.", g: "linear-gradient(135deg,#6b5b95,#dcafea)", icon: "git", emoji: "🚀", noun: "project", match: [] }
  ],
  /* Optional per-repo overrides for the projects page:  "repo-name": { genre, title, text, tags:[], icon, hide:true } */
  repoOverrides: {},
  hideForks: true,
  
  experience: [
    {
      role: "Data Analyst", org: "Kappium, LLC", dates: "Sep 2026 – Present",
      points: [
        "Lead statistical, trend, and forecasting analysis using Python, SQL, and Excel to evaluate business performance and support strategic planning.",
        "Translate business requirements into measurable KPIs and develop interactive dashboards using Power BI and Tableau to communicate actionable insights.",
        "Improve data quality and reporting efficiency through data validation, discrepancy analysis, and automation using Python, Pandas, and NumPy."
      ]
    },
    {
      role: "Software Developer", org: "Tekhnologia Innovations India Pvt. Ltd.", dates: "Jul 2023 – Dec 2024",
      points: [
        "Enhanced Python modules in production, resolving data-processing bottlenecks.",
        "Monitored logs and tested rigorously to fix runtime errors and keep data consistent.",
        "Documented edge cases and defect fixes, standardising error handling to reduce repeat failures."
      ]
    },
    {
      role: "Technical Mentor", org: "Kalvium", dates: "Feb 2024 – May 2024",
      points: [
        "Mentored students building programming and ML applications.",
        "Ran sessions on problem solving, data flow and practical implementation.",
        "Helped learners turn theory into working software."
      ]
    }
  ],

  /* d = devicon name (colour logo from CDN), e = emoji fallback / concept icon */
  skills: {
    "Languages": [{ n: "Python", d: "python" }, { n: "SQL", d: "mysql" }, { n: "Java", d: "java" }, { n: "R", d: "r" }, { n: "TypeScript", d: "typescript" }, { n: "JavaScript", d: "javascript" }],
    "AI & Machine Learning": [{ n: "PyTorch", d: "pytorch" }, { n: "Generative AI", e: "✨" }, { n: "LLMs", e: "🧠" }, { n: "RAG", e: "🔎" }, { n: "Prompt Engineering", e: "💬" }, { n: "AI Agents", e: "🤖" }, { n: "NLTK / spaCy", e: "📝" }, { n: "Model Evaluation", e: "🧪" }, { n: "MLOps", e: "🚀" }, { n: "Responsible AI", e: "🛡️" }],
    "Data & Cloud": [{ n: "AWS", d: "amazonwebservices" }, { n: "Azure", d: "azure" }, { n: "GCP", d: "googlecloud" }, { n: "BigQuery", d: "googlecloud", e: "📊" }, { n: "Snowflake", e: "❄️" }, { n: "Redshift", e: "🟥" }, { n: "MySQL", d: "mysql" }, { n: "Databricks", d: "databricks", e: "🧱" }, { n: "Airflow", d: "apacheairflow" }, { n: "AWS Glue / Lambda", e: "λ" }],
    "Data Processing": [{ n: "Pandas", d: "pandas" }, { n: "NumPy", d: "numpy" }, { n: "ETL Pipelines", e: "🔄" }, { n: "Data Wrangling", e: "🧹" }, { n: "Data Validation", e: "✅" }, { n: "SQL Optimization", e: "⚡" }],
    "Backend & Engineering": [{ n: "Flask", d: "flask" }, { n: "FastAPI", d: "fastapi" }, { n: "REST APIs", e: "🔌" }, { n: "React.js", d: "react" }, { n: "Git", d: "git" }, { n: "GitHub", d: "github" }, { n: "Docker", d: "docker" }, { n: "CI/CD", e: "♾️" }, { n: "Automated Testing", e: "🧪" }, { n: "Distributed Systems", e: "🕸️" }],
    "Analytics & BI": [{ n: "Tableau", d: "tableau" }, { n: "Power BI", d: "powerbi", e: "📈" }, { n: "Looker", e: "👀" }, { n: "Advanced Excel", e: "📗" }, { n: "A/B Testing", e: "🔀" }, { n: "Forecasting", e: "🔮" }, { n: "EDA", e: "🔍" }, { n: "KPI Dashboards", e: "🎯" }, { n: "Regression", e: "📐" }, { n: "Product Analytics", e: "📦" }]
  },
  learning: { line: "I'm learning new skills every single day — and getting a little better with every project I build.", sub: "Currently deepening: agentic workflows · RAG · MLOps · distributed systems" },

  tableauProfile: "saloni.nathani",
  dashboards: [
    {
      title: "SaaS Customer Churn & Revenue Retention",
      desc: "Explore churn behaviour, customers and recurring revenue.",
      viz: "bars",
      match: "churn",
      url: "https://public.tableau.com/app/profile/saloni.nathani/viz/SaaSCustomerChurnRevenueRetentionDashboard/CustomerOverview"
    },
    {
      title: "NetPulse — Global Infrastructure Intelligence",
      desc: "Explore global submarine cable networks, infrastructure distribution and connectivity trends.",
      viz: "line",
      match: "netpulse",
      url: "https://public.tableau.com/app/profile/saloni.nathani/viz/NetPulse-GlobalInfrastructureIntelligence/NetPulseOverview"
    },
    {
      title: "Airline Operations Control Center",
      desc: "Operational reporting and airline performance insights.",
      viz: "ring",
      match: "airline",
      url: "https://public.tableau.com/app/profile/saloni.nathani/viz/AirlineOperationsControlCenter/Dashboard1"
    }
  ],   // Home shows these three. The "More dashboards" page lists EVERYTHING on your Tableau Public profile automatically.

  /* ===== The hiring story (shown after Achievements on home + About page). Images keep their natural proportions. ===== */
  story: {
    eyebrow: "The story behind the résumé",
    title: "How I turn <span class=\"g\">messy data</span> into shipped work.",
    lead: "Nine short chapters on how I work — from the first conversation to the final handoff.",
    chapters: [
      { t: "Listen first", img: ["stakeholders.gif"], text: "Every project I've shipped started with a conversation, not an editor. I sit with the people who will rely on the data and ask what decision they're really trying to make — then turn that into requirements a pipeline can actually meet.", why: "Requirements built from real needs, not guesses." },
      { t: "Sketch the whole system", img: ["strategy.jpg"], text: "Then comes the whiteboard: sources, transformations, checks, owners. I map the full flow before writing code, so the plan survives contact with real, high-volume data.", why: "Fewer surprises once it reaches production." },
      { t: "Build it with people", img: ["office-teamwork.gif"], text: "I build alongside engineers, analysts and business teams — integrating multiple REST APIs and automating the repetitive ETL steps nobody wants to run by hand.", why: "Automation that teammates actually adopt." },
      { t: "Make the numbers speak", img: ["analytics-studio.gif", "dashboard-desk.jpg"], text: "Data only matters when someone can act on it. I turn pipelines into KPI dashboards and clear stories — my Tableau reports on churn, airline operations and pricing are public.", why: "Insights decision-makers can use in the meeting." },
      { t: "Sweat the details", img: ["reports.jpg"], text: "Trust lives in the details. In production I read the logs nobody else read, tested rigorously and fixed runtime errors until the data stayed consistent, run after run.", why: "Reliable pipelines and consistent data integrity." },
      { t: "Write it all down", img: ["notes-desk.jpg"], text: "Documentation isn't an afterthought. I record edge cases, defect fixes and error-handling rules so the next engineer — or the next version of me — starts with answers, not archaeology.", why: "Fewer repeat failures, easier maintenance." },
      { t: "Explain it simply", img: ["analytics.jpg", "communication.gif"], text: "If only I understand the system, I haven't finished the job. I explain data flow and trade-offs in plain language — in stakeholder meetings, in reviews and in my published research.", why: "Everyone knows what was built, and why." },
      { t: "Bring people along", img: ["leadership.gif"], text: "As a technical mentor at Kalvium, I guided students from their first bug to working ML projects. Teaching keeps my own fundamentals sharp and my communication honest.", why: "Someone who raises the whole team's level." },
      { t: "Ship it together", img: ["teamwork.gif", "digital.jpg"], text: "Good software is a team sport. I keep handoffs clean, keep stakeholders in the loop, and stay with it until it's live and working.", why: "Shared ownership, delivered." }
    ],
    outro: { title: "Your next chapter?", text: "If you need someone who can build the pipeline, explain it, and own it — I'd love to talk." }
  },

  achievements: [
    { e: "🏅", t: "Scholar Award 2026", s: "Pace University · MS Information Systems", d: "Awarded for outstanding academic performance, graduating with a 4.0 GPA.", issuer: "Pace University · Seidenberg School", pdf: "assets/certificates/Scholar Award.pdf", blurb: "Presented with the Information Systems Scholar Award on May 16, 2026." },
    { e: "🎤", t: "ADT Talk Finalist 2021", s: "MIT ADT University", d: "Selected as a finalist in the university's ADT Talk speaking programme.",  issuer: "MIT Art, Design & Technology University, Pune", pdf: "assets/certificates/ADT talk.pdf", blurb: "Recognized as a finalist in MIT-ADT Talk, held September 29–30, 2021." }
  ],
  education: [
    { t: "M.S. Information Systems", s: "Pace University, New York · Jan 2025 – May 2026", d: "GPA 4.0/4.0 · Scholar Award 2026" },
    { t: "B.Tech Computer Science & Engineering", s: "MIT ADT University, Maharashtra · Sep 2020 – May 2024", d: "GPA 3.3/4.0 · ADT Talk Finalist 2021" }
  ],
  publications: [
    { t: "Sign Language Interpreter for Physically Challenged People", s: "IJARSCT · May 2024", d: "Published · DOI available",
      authors: "Madhur Gattani, Saloni Nathani, Mohit Agrawal, Adarsh Kashyap",
      venue: "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT), Vol. 4, Issue 3, pp. 385–391",
      doi: "10.48175/IJARSCT-18259", pdf: "assets/papers/IJARSCT_Sign_Language_Interpreter_2024.pdf", status: "published",
      blurb: "An AI/ML-based interpreter that recognises sign-language gestures in real time and converts them to text and speech, using computer vision (OpenCV), gesture recognition and text-to-speech to reduce communication barriers for people with hearing loss." },
    { t: "Building Data Pipelines Using Python: A Hands-On Journey in Web Scraping, Analysis, and Visualization", s: "ICERI 2025 · Dec 2025", d: "Published · Conference proceedings",
      authors: "M. Tedeschi, M.G. Gattani, S. Sanjaybhai Nathani, H. Patel, S. Belich, S. Gabani",
      venue: "Proceedings of ICERI2025 · 10–12 November 2025, Seville, Spain · pp. 5133–5139 · ISBN 978-84-09-78706-7", pdf: "assets/papers/ICERI2025_Data_Pipelines_Python.pdf", status: "published",
      blurb: "Two hands-on Python projects — NBA statistics scraping and a Hacker News scraper — compared as end-to-end pipelines: acquisition, cleaning, change detection, analysis and visualisation with Beautiful Soup, pandas, Matplotlib and Seaborn." },
    { t: "An Autonomous Reinforcement Learning Agent for KPI-Driven Business Decision Making", s: "In process · to be published soon", d: "In process",
      authors: "Saloni Sanjaybhai Nathani (Pace University)",
      venue: "Manuscript in process — venue to be announced", pdf: "assets/papers/KPI_RL_Agent_Draft_In_Process.pdf", status: "inprocess",
      blurb: "A Deep Q-Network agent that learns managerial actions in a simulated KPI environment (revenue, cost, churn, satisfaction) and is benchmarked against rule-based and static policies. The preview shows the current working draft." }
  ],
  certifications: [
    { t: "INSPIRE (International Student Professional Readiness Education) Program Certification", s: "Pace University · Digital badge", d: "Verified on Credly",
      issuer: "Pace University", pdf: "", img: "https://images.credly.com/images/faa56f99-0c73-4320-9c15-c651e3a96eec/linkedin_thumb_image.png",
      credly: "https://www.credly.com/badges/bb8f8d58-96ea-40b8-9c89-a972c556f47e",
      blurb: "Earners have developed the career-readiness competencies needed to enter pre-professional and professional roles: identifying career goals and planning for them, recognising strengths and growth areas, building professional relationships, self-advocating effectively, and seeking opportunities to keep building skills." },
    { t: "McKinsey.org Forward Program", s: "McKinsey.org · 7 Jul 2025", d: "Verified on Credly",
      issuer: "McKinsey.org", pdf: "assets/certificates/McKinsey_Forward_Program.pdf", img: "https://images.credly.com/images/94f4180f-4139-4529-9cd1-c5ae95b12f5f/linkedin_thumb_blob",
      credly: "https://www.credly.com/badges/8adfae40-a6d9-429f-acf8-d3ebf3c07862",
      blurb: "Online learning programme on practical skills for the future of work: applying the McKinsey approach to problem-solving, communicating with influence, building adaptable and resilient habits, and developing a foundational digital toolkit." },
    { t: "Deloitte Australia — Data Analytics Job Simulation", s: "Forage · 13 Jul 2025", d: "Certificate of completion",
      issuer: "Deloitte (via Forage)", pdf: "assets/certificates/Deloitte_Data_Analytics_Job_Simulation.pdf", img: "", credly: "",
      blurb: "Virtual work experience in which I completed practical tasks in data analysis and forensic technology." },
    { t: "AWS Data Visualization Demonstrated", s: "AWS Training & Certification · 5 Dec 2026", d: "Verified on Credly",
      issuer: "AWS Training & Certification", pdf: "assets/certificates/aws-data-visualization.pdf", img: "", credly: "https://www.credly.com/badges/a35ba2d9-490e-4405-bc61-9c2769685dad",
      blurb: "Demonstrated practical data visualization skills through an AWS Training & Certification microcredential assessment."},
    { t: "Cloud Computing Fundamentals", s: "IBM SkillsBuild · 4 Dec 2026", d: "Verified on Credly",
      issuer: "IBM SkillsBuild", pdf: "assets/certificates/ibm-cloud-fundamentals.pdf", img: "", credly: "https://www.credly.com/badges/0f368b27-e406-42f0-9892-e416a9cc2089",
      blurb: "Completed IBM SkillsBuild learning focused on foundational cloud computing concepts and technologies." },
    { t: "Retrieval-Augmented Generation for Enhanced AI Outputs", s: "IBM SkillsBuild · 3 Dec 2026", d: "Verified on Credly",
      issuer: "IBM SkillsBuild", pdf: "assets/certificates/ibm-rag-enhanced-ai.pdf", img: "", credly: "https://www.credly.com/badges/c3a08165-fa44-430c-b3e1-9ce46e581f50",
      blurb: "Completed training in retrieval-augmented generation and the use of retrieved information to enhance AI-generated responses." },
    { t: "Job Application Essentials", s: "IBM SkillsBuild · 23 Aug 2021", d: "Verified on Credly", 
      issuer: "IBM SkillsBuild", pdf: "assets/certificates/ibm-job-application-essentials.pdf", img: "", credly: "https://www.credly.com/badges/16e9b955-5f4e-472c-b201-3e0b47bf5a9d",
      blurb: "Completed IBM SkillsBuild learning focused on essential job application and career preparation skills." },
    { t: "Use Generative AI for Software Development", s: "IBM SkillsBuild · 3 Dec 2026", d: "Certificate of completion",
      issuer: "IBM SkillsBuild", pdf: "assets/certificates/ibm-generative-ai-software-development.pdf", img: "", credly: "",
      blurb: "Completed training covering the application of generative AI to software development workflows." },
    { t: "Introduction to Artificial Intelligence", s: "IBM SkillsBuild · 7 Feb 2023", d: "Certificate of completion",
      issuer: "IBM SkillsBuild", pdf: "assets/certificates/ibm-introduction-to-ai.pdf", img: "", credly: "",
      blurb: "Completed an introductory IBM SkillsBuild course covering foundational artificial intelligence concepts." }
  ],

  aboutSummary: [
    "I'm a data analyst with a software development background who enjoys turning complex data into meaningful insights, solving business problems, and building reliable analytical solutions.",

    "At Kappium, I leverage Python, SQL, and Excel to analyze business performance, identify trends, forecast outcomes, and develop interactive dashboards using Power BI and Tableau. Previously, at Tekhnologia Innovations, I optimized Python modules, resolved data-processing bottlenecks, and improved the reliability of production systems."
  ],
  facts: [["Based in", "Jersey City, NJ"], ["Role", "Data Analyst · Software & AI"], ["Education", "MS, Pace University"], ["Recognition", "Scholar Award 2026"]],

  defaultResume: "assets/resume/Saloni_Nathani_CV.pdf",
  defaultPhoto: "assets/images/about-default.jpg"
};
