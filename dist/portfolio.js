/* Profile and project content, based on Tommy's résumé and project repositories. */
window.PORTFOLIO = {
  sampleMode: false,
  name: "Tommy Wang",
  formalName: "ShenYi (Tommy) Wang",
  initials: "TW",
  role: "Software developer · U of T",
  location: "Toronto, Ontario",
  email: "shenyi.wang@mail.utoronto.ca",
  github: "https://github.com/Grimshock1015",
  linkedin: "https://www.linkedin.com/in/tommy-wang1015",
  resumeUrl: "./assets/tommy-wang-resume.pdf",
  intro: "I build practical software across AI, Android, and data. Explore my projects, technical contributions, and experience.",
  about: [
    "I'm ShenYi (Tommy) Wang, a University of Toronto student in the Honours BSc Computer Engineering Specialist Program and a University of Toronto Scholar. My work spans retrieval-augmented generation, Android development, machine learning, and interactive games.",
    "At GienTech, I worked with a three-person cross-functional team to build a medical-device Q&A prototype grounded in company manuals. My projects include sustainability habit tracking, Toronto neighbourhood safety-index modelling, a 48-hour game jam, and a Google Sheets export extension for Apache Superset."
  ],
  interests: ["Applied AI", "Android development", "Data modelling", "Interactive storytelling"],
  skills: [
    { title: "Languages & web", items: ["Python", "C", "Java", "SQL", "JavaScript", "TypeScript", "HTML/CSS", "PHP", "WebRTC"] },
    { title: "AI & machine learning", items: ["PyTorch", "scikit-learn", "XGBoost", "LangChain", "RAGAS"] },
    { title: "Databases", items: ["MySQL", "Firebase", "MongoDB", "Milvus", "NeDB"] },
    { title: "Tools & practices", items: ["Git", "Linux", "Docker", "Android Studio", "Agile / Scrum"] }
  ],
  experience: [
    {
      period: "Summer 2025",
      title: "Software Design Intern",
      organization: "GienTech · China",
      description: "Built a medical-device Q&A prototype with Python, LangChain, Xinference, and Milvus. Converted company manuals into searchable embeddings, retrieved source passages for answers, and assessed response quality with RAGAS on an internal 500-question benchmark. Delivered the prototype with a three-person cross-functional Agile team."
    }
  ],
  education: {
    label: "Undergraduate studies",
    logo: "./assets/education/uoft.svg",
    logoTone: "navy",
    logoAlt: "University of Toronto logo",
    degree: "Honours BSc · Computer Engineering Specialist Program",
    institution: "University of Toronto",
    period: "2023–2027",
    distinction: "University of Toronto Scholar",
    additional: [
      {
        label: "International exchange",
        logo: "./assets/education/nus.jpg",
        logoAlt: "National University of Singapore logo",
        degree: "Exchange Student",
        institution: "National University of Singapore",
        period: "2026"
      }
    ]
  },
  projects: [
    {
      id: "deep-hedging",
      title: "Deep Hedging",
      subtitle: "Training option hedges for changing market conditions.",
      category: "Data & ML",
      tags: ["Python", "PyTorch", "Quantitative Finance", "Robust Optimization"],
      year: "Dec 2026",
      typeLabel: "University of Toronto research",
      image: "./assets/deep-hedging/crisis-tail-loss.png",
      imageAlt: "Pooled average loss in the worst 25% of 62 S&P 500 crisis contracts. Time-weighted CVaR measured 6.419, time-weighted WRAP 4.245, and state-weighted WRAP 4.207 points per 100 opening index points. Lower is better.",
      overview: "Our team reproduced neural-network hedging baselines from Buehler et al. (2019) and extended WRAP, a method for training hedges against market shifts. We gave more weight to recent market scenarios whose opening conditions resembled the current market in volatility level, volatility trend, and recent returns. We tested the method on simulated price paths and historical S&P 500 option hedges.",
      contribution: [
        "Co-authored the technical report with Fan Zhang and Yiqing Irene Huang, documenting the baseline replication, the state-weighted extension, and the experimental results."
      ],
      resultTitle: "Historical crisis backtest",
      learned: "Across 62 crisis-period contracts, the average loss in the worst 25% of outcomes (CVaR at 75%) fell from 6.419 for time-weighted CVaR to 4.245 for time-weighted WRAP and 4.207 for three-feature state-weighted WRAP. These are points per 100 opening index points after trading costs. Most of the pooled improvement came from WRAP training, and results varied by crisis episode.",
      liveUrl: "https://github.com/TheAnthology/a-technical-report-on-deep-hedging-methods/blob/main/Deep_Hedge_Report.pdf",
      liveLabel: "Read the report (PDF)",
      sourceUrl: "https://github.com/TheAnthology/a-technical-report-on-deep-hedging-methods",
      sourceLabel: "View research code"
    },
    {
      id: "reelmatch",
      title: "ReelMatch",
      subtitle: "Movie recommendations with a reason behind every match.",
      category: "Applied AI",
      tags: ["Python", "FastAPI", "React", "Collaborative filtering"],
      year: "Nov 2026",
      typeLabel: "Explainable recommendation engine",
      image: "./assets/reelmatch/recommendations.png",
      imageAlt: "ReelMatch recommending movies from a two-film taste profile, with similarity explanations, star ratings, and discovery controls.",
      galleryLabel: "INSIDE REELMATCH",
      gallery: [
        { src: "./assets/reelmatch/recommendations.png", caption: "Personalized discovery · ratings, explanations, and variety controls", alt: "ReelMatch showing personalized movie suggestions based on Alien and Toy Story ratings, with a saved taste profile and adjustable discovery settings." },
        { src: "./assets/reelmatch/benchmark.png", caption: "Chronological benchmark · measured ranking quality and catalog coverage", alt: "ReelMatch's benchmark dashboard comparing popularity, collaborative filtering, and hybrid recommendations on 300 held-out users." }
      ],
      overview: "An explainable movie discovery app built on MovieLens 1M. Users rate a few films, receive recommendations that exclude movies they have already rated, and inspect the preferences behind each match. The app supports genre filters, four ranking methods, browser-local taste profiles, and a discovery slider for novelty and variety.",
      contribution: [
        "Implemented item-based collaborative filtering with overlap shrinkage and a hybrid ranker combining rating patterns, genre similarity, and a weighted popularity prior.",
        "Built a React and FastAPI workflow with persistent browser-local ratings, similarity-based explanations, genre filters, and adjustable discovery controls.",
        "Added repeatable training, JSON/NPZ model persistence, 26 automated tests, and a global chronological evaluation that fits on earlier ratings, tunes discovery on validation data, and scores a held-out test sample."
      ],
      resultTitle: "Measured recommendation quality",
      learned: "On a deterministic sample of 300 eligible held-out users, collaborative filtering achieved 0.218 NDCG@10 versus 0.120 for the popularity baseline. The hybrid model reached 0.211 NDCG@10 with broader catalog coverage: 6.04% versus 5.38% for collaborative filtering. These offline results use historical ratings and do not establish live user satisfaction.",
      liveUrl: "",
      sourceUrl: "https://github.com/Grimshock1015/reelmatch-recommender"
    },
    {
      id: "folio",
      title: "Folio",
      subtitle: "Document answers you can trace to the source.",
      category: "Applied AI",
      tags: ["TypeScript", "RAG", "GPT-6.1 Sol", "SQLite"],
      year: "Nov 2026",
      typeLabel: "Document assistant",
      image: "./assets/folio/document-answer.jpg",
      imageAlt: "Folio answering a question about sample API documentation with numbered citations and a source evidence panel.",
      galleryLabel: "INSIDE FOLIO",
      gallery: [
        { src: "./assets/folio/document-answer.jpg", caption: "Source search · cited passages and document versions", alt: "Folio displaying its source-search fallback with cited fictional Atlas API passages, document versions, and source evidence." }
      ],
      overview: "A document assistant for finding answers across PDF, Markdown, and text files. Folio retrieves relevant passages before answering, so readers can inspect the document, version, page, and section behind a citation. It supports local source search and optional GPT-6.1 Sol generation through AI Space.",
      contribution: [
        "Implemented document import, text chunking, persistent storage, and BM25-style keyword retrieval with document and version filters.",
        "Connected retrieved passages to cited answers and an evidence panel, with an extractive fallback when AI generation is unavailable and an insufficient-evidence response when no usable passages match.",
        "Added a repeatable retrieval benchmark with 10 labeled sample cases to check source matching and version selection."
      ],
      resultTitle: "Engineering focus",
      learned: "Built a complete retrieval-to-answer workflow with React, TypeScript, Cloudflare Workers, D1/SQLite, and PDF.js. The current retriever uses lexical ranking; the small sample benchmark is a regression check, rather than a claim of accuracy on arbitrary documents.",
      liveUrl: "",
      sourceUrl: "https://github.com/Grimshock1015/folio-document-assistant"
    },
    {
      id: "pulse",
      title: "Pulse",
      subtitle: "Follow an API from the first failure to recovery.",
      category: "Engineering",
      tags: ["React", "TypeScript", "Cloudflare Workers", "SQLite"],
      year: "Nov 2026",
      typeLabel: "Local API monitor",
      image: "./assets/pulse/dashboard.jpg",
      imageAlt: "Pulse's local monitoring dashboard showing observed HTTP failures, a response-time chart, and recent check history.",
      galleryLabel: "INSIDE PULSE",
      gallery: [
        { src: "./assets/pulse/dashboard.jpg", caption: "Service dashboard · measured checks and response times", alt: "Pulse walkthrough dashboard with HTTP outcomes, a sample success rate, and a response-time history chart." },
        { src: "./assets/pulse/incidents.jpg", caption: "Incident timeline · failure evidence and recovery", alt: "Pulse showing an open incident and a recovered incident after a controlled local walkthrough." }
      ],
      overview: "A local API monitoring application with manual and scheduled HTTP checks, response-time history, and incident tracking. Three consecutive failed checks open an incident; a successful check records recovery. The app runs on your computer, and its source repository is private.",
      contribution: [
        "Built endpoint management, persisted check history, and a React dashboard backed by a Cloudflare Worker and local D1/SQLite.",
        "Implemented browser-independent scheduling, database leases to coordinate overlapping checks, and atomic incident transitions with retained failure evidence.",
        "Added a reproducible six-step walkthrough covering healthy responses, latency, repeated HTTP 503 failures, and recovery, plus CI and local HTTP smoke checks."
      ],
      resultTitle: "Verified local release",
      learned: "Released v0.7.0 with 139 tests and 56 HTTP smoke scenarios. Dashboard percentages describe the retained check samples, rather than continuous uptime. The screenshots show measured results from the controlled walkthrough; optional AI summaries remain future work.",
      liveUrl: "",
      sourceUrl: "https://github.com/Grimshock1015/pulse-uptime-monitor",
      sourceLabel: "Private repository"
    },
    {
      id: "rafflesgo",
      title: "RafflesGo",
      subtitle: "Coordinate conservation walks and preserve field observations.",
      category: "Engineering",
      tags: ["React", "Fastify", "Firebase", "IndexedDB"],
      year: "Mar–Apr 2026",
      typeLabel: "Full-stack team project",
      image: "./assets/rafflesgo/dashboard.jpg",
      imageAlt: "RafflesGo's actual dashboard interface in a local preview with fictional demo data, showing survey progress, attendance, and encounter-rate charts.",
      galleryLabel: "INSIDE RAFFLESGO · LOCAL DEMO",
      gallery: [
        { src: "./assets/rafflesgo/dashboard.jpg", caption: "Dashboard · fictional demo data", alt: "Original RafflesGo dashboard showing a demo volunteer's survey progress and attendance charts; figures are fictional examples." },
        { src: "./assets/rafflesgo/saved-drafts.jpg", caption: "Saved sighting drafts · fictional demo data", alt: "RafflesGo's saved-drafts page showing two fictional observations persisted through the app's local IndexedDB service." },
        { src: "./assets/rafflesgo/observation-form.jpg", caption: "Observation form · reopened demo draft", alt: "The original sighting form reopened from a fictional draft, with observation status, survey walk, date, time, and media controls." },
        { src: "./assets/rafflesgo/tutorial.jpg", caption: "Volunteer onboarding · local preview", alt: "RafflesGo's original Welcome to RafflesGo tutorial dialog over the sighting form in a local demo preview." }
      ],
      overview: "A team-built conservation volunteer platform for organizing Raffles’ banded langur survey walks and recording observations. The application supports walk registration, location and media details for sightings, and volunteer and administrator workflows. Its React frontend connects to a Fastify API with Firebase Authentication and Firestore.",
      contribution: [
        "Implemented the initial sighting-submission flow across the frontend page, API routes, schemas, and backend service.",
        "Added IndexedDB storage for local sighting drafts, integrated draft management into the interface, and wrote draft-storage tests. Users can reopen saved drafts for submission.",
        "Built role-specific first-login tutorials and a button to reopen them, with mocked Firebase and API tests for the onboarding flow."
      ],
      resultTitle: "Full-stack workflow",
      learned: "Worked across typed API boundaries, browser persistence, and onboarding in a team application. The project generates its OpenAPI specification from backend schemas and uses a generated TypeScript client in the frontend. The contributions above are reflected in my March–April 2026 commits. Gallery screenshots show the original interface with fictional demo data.",
      liveUrl: "",
      sourceUrl: "https://github.com/Grimshock1015/rafflesgo-group-10-public"
    },
    {
      id: "superset",
      title: "Apache Superset",
      subtitle: "Export a dashboard directly into Google Sheets.",
      category: "Engineering",
      tags: ["Python", "TypeScript", "Google Sheets", "Celery"],
      year: "Oct 2026–Present",
      visual: "superset",
      typeLabel: "Team extension · working demo",
      image: "./assets/superset/dashboard-export.jpg",
      imageAlt: "Apache Superset's USA Births Names dashboard with Export to Google Sheets selected in the dashboard Download menu.",
      galleryLabel: "DASHBOARD EXPORT",
      gallery: [
        { src: "./assets/superset/dashboard-export.jpg", caption: "Superset dashboard · Export to Google Sheets", alt: "The dashboard Download menu offers Export to Google Sheets alongside the native export formats." },
        { src: "./assets/superset/google-sheets-about.jpg", caption: "Google Sheets · 10 chart tabs and export metadata", alt: "The exported spreadsheet's About tab lists all 10 charts, their row counts and source links, with no skipped charts." },
        { src: "./assets/superset/google-sheets-genders.jpg", caption: "Genders by State · query results in Google Sheets", alt: "The Genders by State spreadsheet tab shows dates and separate Boys and Girls columns for each state." }
      ],
      video: {
        src: "./assets/superset/dashboard-export-demo.mp4",
        poster: "./assets/superset/dashboard-export.jpg",
        caption: "A 28-second captioned walkthrough of a real dashboard export. All 10 charts were exported, with no skips. Captured in November 2026."
      },
      overview: "A team-built extension that sends Apache Superset query results directly to Google Sheets. My dashboard export work builds on the existing SQL Lab and individual-chart paths, creating chart tabs in dashboard order and an About tab with filter context, chart links, row counts, and any skipped charts.",
      contribution: [
        "Implemented the dashboard Download action and a private background export task, with status polling and a completion link to the new spreadsheet.",
        "Carried active native filters into the export and ran chart queries as the requesting Superset user, with permission checks in the worker.",
        "Addressed review feedback on cancellation, cell budgeting, and user-facing errors, then demonstrated a local Superset and Celery deployment exporting to a real Google account."
      ],
      resultTitle: "Verified demo",
      learned: "The recorded USA Births Names export produced 10 chart tabs plus About, with no skipped charts. The demo ran against a local Superset deployment with the required core extension APIs and Google OAuth configuration. The dashboard extension PR is available for review.",
      liveUrl: "https://github.com/orion222/superset-google-sheets/pull/13",
      liveLabel: "View dashboard export PR",
      sourceUrl: "https://github.com/orion222/superset-google-sheets",
      sourceLabel: "View team extension"
    },
    {
      id: "planetze",
      title: "Planetze",
      subtitle: "Sustainability habits, tracked day by day.",
      category: "Mobile",
      tags: ["Java", "Android", "Firebase"],
      year: "Dec 2024",
      visual: "planetze",
      typeLabel: "Android course project",
      image: "./assets/planetze/eco-tracker.jpg",
      imageAlt: "Planetze's Eco Tracker screen showing daily carbon emissions by activity category.",
      imageOrientation: "portrait",
      galleryLabel: "INSIDE THE APP",
      cardImages: ["./assets/planetze/welcome.jpg", "./assets/planetze/eco-tracker.jpg", "./assets/planetze/eco-gauge.jpg"],
      gallery: [
        { src: "./assets/planetze/eco-balance.jpg", caption: "Eco Balance · sustainability projects", alt: "Planetze Eco Balance screen displaying a reforestation project in Kenya." },
        { src: "./assets/planetze/eco-gauge.jpg", caption: "Eco Gauge · emissions comparison", alt: "Planetze Eco Gauge screen with local and global emissions comparisons and a daily chart." },
        { src: "./assets/planetze/eco-tracker.jpg", caption: "Eco Tracker · daily emissions", alt: "Planetze Eco Tracker screen with a circular emissions chart for transportation, food, and shopping." },
        { src: "./assets/planetze/transport-questionnaire.jpg", caption: "Transport questionnaire", alt: "Planetze onboarding question about weekly public transport usage, with selectable time ranges." },
        { src: "./assets/planetze/carbon-footprint-info.jpg", caption: "Carbon footprint information", alt: "Planetze educational screen explaining carbon footprints and their connection to climate change." },
        { src: "./assets/planetze/welcome.jpg", caption: "Welcome · login & registration", alt: "Planetze welcome screen with login and registration buttons." },
        { src: "./assets/planetze/onboarding.jpg", caption: "Sustainability onboarding", alt: "Planetze introduction with an illustrated Earth and the message Empowering You to Live Sustainability Everyday." }
      ],
      overview: "Developed habit-management features for Planetze, an Android carbon-tracking course project for an external company. The completed app lets users adopt sustainability habits, log activity, and find habits relevant to their activity patterns.",
      contribution: [
        "Implemented per-user habit histories in Firebase, duplicate-adoption checks, and date-based logging for calendar views.",
        "Built rule-based recommendations using each user's most frequent activity categories.",
        "Added keyword, category, and impact filters to help users discover relevant habits."
      ],
      resultTitle: "Project outcome",
      learned: "Delivered habit-management features in the completed Android app. Earned a 10/10 individual score; the team received 96% and was selected for an external-company showcase.",
      liveUrl: "",
      sourceUrl: "https://github.com/Grimshock1015/Planetze"
    },
    {
      id: "gamejam",
      title: "Dream Detective",
      subtitle: "A branching narrative puzzle game in 48 hours.",
      category: "Games",
      tags: ["Godot", "GDScript", "JSON"],
      year: "Jan 2026",
      visual: "gamejam",
      typeLabel: "Global Game Jam 2026",
      image: "./assets/dream-detective/dream-investigation.png",
      imageAlt: "Dream Detective gameplay showing a colourful dream scene with characters, clues, and dialogue.",
      gallery: [
        { src: "./assets/dream-detective/dialogue.png", caption: "Dialogue & character interaction", alt: "Dream Detective dialogue scene with an investigator, a seated character, and a hand-drawn room." },
        { src: "./assets/dream-detective/character-notebook.png", caption: "Character notebook", alt: "An open investigation notebook with character portraits and case folders." },
        { src: "./assets/dream-detective/dream-investigation.png", caption: "Dream investigation", alt: "A colourful office dream scene with several characters, a cat, and an investigator's dialogue." },
        { src: "./assets/dream-detective/clue-notebook.png", caption: "Clue notebook & deduction", alt: "An open notebook of illustrated clues and a clue-combination area against a bright dream background." },
        { src: "./assets/dream-detective/kitchen-exploration.png", caption: "Kitchen exploration", alt: "A hand-drawn pink kitchen scene with a character, a cat, and the investigation interface." }
      ],
      overview: "Developed a playable 2D narrative puzzle game with a team during a 48-hour Global Game Jam. The prototype connects scripted interactions, puzzle progression, UI, and branching dialogue.",
      contribution: [
        "Implemented Area2D triggers, scripted interactions, UI elements, and puzzle logic in GDScript.",
        "Connected player actions to in-game events and puzzle progression.",
        "Created JSON-based branching dialogue to represent player choices and display different narrative responses."
      ],
      resultTitle: "Prototype detail",
      learned: "The playable team prototype combines Godot interaction logic with JSON dialogue paths, allowing player selections to affect the story responses shown in the game.",
      liveUrl: "https://mambojiang.itch.io/dream-detective",
      sourceUrl: ""
    },
    {
      id: "doodle-jump",
      title: "Doodle Jump",
      subtitle: "A platform-jumping game built in MIPS assembly.",
      category: "Games",
      tags: ["MIPS Assembly", "Bitmap Graphics", "Memory-mapped I/O"],
      year: "Winter 2025",
      typeLabel: "CSCB58 course project",
      image: "./assets/doodle-jump/illustration.svg",
      imageAlt: "Project illustration of a pixel character and platforms, with labels for MIPS assembly and bitmap graphics; this is not a gameplay screenshot.",
      overview: "A scrolling platform game implemented in MIPS assembly for CSCB58. The game combines gravity and platform collision with randomized and moving platforms, score tracking, and animated coin, slow-time, and double-jump pickups.",
      contribution: [
        "Implemented bitmap drawing through direct memory writes and keyboard input through memory-mapped I/O.",
        "Built the timed update and render loop, platform collision, scrolling camera, and moving-platform behavior.",
        "Added animated pickups and explicit game states for score, temporary effects, double jumping, falling, and restarting."
      ],
      resultTitle: "Low-level engineering",
      learned: "Connected rendering, input, and gameplay state through MIPS registers and memory. Controls in the source use A/D to move, W for an available double jump, R to restart, and Q to quit. The repository includes the assembly source and a recorded course demonstration; the portfolio artwork is an illustration.",
      liveUrl: "https://youtu.be/W7YNHFM5e6s",
      liveLabel: "Watch demo",
      sourceUrl: "https://github.com/Grimshock1015/Doodle_jump"
    },
    {
      id: "safety",
      title: "Toronto Safety Index",
      subtitle: "Time-aware modelling across 158 neighbourhoods.",
      category: "Data & ML",
      tags: ["Python", "scikit-learn", "XGBoost"],
      year: "Dec 2025",
      visual: "safety",
      typeLabel: "Machine learning project",
      image: "",
      imageAlt: "",
      overview: "Built a regression dataset for 158 Toronto neighbourhoods by mapping police-reported crime categories to severity weights and a 0–1 safety-index target. Compared four regression models using a chronological holdout.",
      contribution: [
        "Engineered one- to three-month lag features and trained linear, ridge, random-forest, and XGBoost regressors on 2020–2023 data.",
        "Reserved 2024–2025 as a chronological holdout for model comparison.",
        "Tuned XGBoost tree depth and estimator count with five-fold TimeSeriesSplit before evaluating the held-out period."
      ],
      resultTitle: "Model evaluation",
      learned: "XGBoost achieved the lowest reported test MSE among the four models: 0.00270 MSE and 0.8176 R², approximately 3.6% lower MSE than the linear baseline of 0.00280.",
      liveUrl: "",
      sourceUrl: "https://github.com/Grimshock1015/toronto-nsi-prediction"
    }
  ]
};
