import type { Project } from "./data";

export type Locale = "fr" | "en";

export type Dictionary = {
  nav: { href: string; label: string }[];
  founder: string;
  heroLead: string;
  typewriter: string[];
  ctaProjects: string;
  ctaExpertise: string;
  home: {
    expertiseTitle: string;
    expertiseSubtitle: string;
    skillsTitle: string;
    languagesTitle: string;
    visualizationTitle: string;
    cloudTitle: string;
    highlightsTitle: string;
    discoverTitle: string;
    discoverText: string;
    discoverCta: string;
  };
  about: {
    title: string;
    subtitle: string;
    educationTitle: string;
    domainsTitle: string;
    domainsSubtitle: string;
    softSkillsTitle: string;
    intro: string[];
    education: string[];
    domains: { category: string; items: string[] }[];
    softSkills: string[];
  };
  projectsPage: {
    title: string;
    subtitle: string;
  };
  footer: {
    contacts: string;
  };
  services: { icon: string; title: string; description: string }[];
  highlights: { title: string; description: string }[];
  projectSections: {
    id: string;
    title: string;
    projects: Project[];
  }[];
  techSkills: { category: string; items: string }[];
  languages: { group: string; items: string }[];
  tools: { group: string; items: string }[];
};

const techSkillsShared = [
  {
    categoryKey: "frontend",
    items:
      "React 18/19 + TypeScript, Vite, CRA, Next.js, Wouter, React Router, TanStack Query (+ Virtual), React Hook Form + Zod, Tailwind, shadcn/ui (Radix), Framer Motion, Recharts, Leaflet / React-Leaflet, Lucide / React Icons, TipTap, Uppy, Daily.co, html2canvas / html2pdf / jsPDF, Tesseract.js, face-api, Axios, i18next, xlsx, currency-codes, Bootstrap 3, jQuery",
  },
  {
    categoryKey: "dotnet",
    items:
      "ASP.NET MVC 5 (.NET Framework 4.7.2), Entity Framework 6, IIS / IIS Express, JWT, Newtonsoft.Json, iText, Rotativa (PDF), Stripe.net, Twilio, Flutterwave",
  },
  {
    categoryKey: "backend",
    items:
      "Node.js, Express (+ Express 5), TypeScript, Passport.js, express-session, connect-pg-simple, Drizzle ORM + Drizzle Kit, bcryptjs, Zod, Joi, Multer / express-fileupload, Nodemailer + SendGrid, node-cron, Sharp, PDFKit / pdf-parse / pdfjs-dist / Puppeteer, xlsx / PapaParse, IMAP (imap-simple), WebSocket (ws), Redis, Bull / BullMQ, compression, cookie-parser, dotenv, Django, REST APIs",
  },
  {
    categoryKey: "mobile",
    items: "Expo 53, React Native 0.79, Flutter (Android/iOS), expo-secure-store, WebView, EAS Build",
  },
  {
    categoryKey: "whatsapp",
    items:
      "whatsapp-web.js, whatsapp-server (Express, BullMQ, ioredis, node-cron, PDFKit), whatsapp-invoice-worker (mssql, PDFKit), Passport Telegram",
  },
  {
    categoryKey: "ai",
    items:
      "ML, DL, NLP, Vision, RAG, FAISS, OpenAI, Google Gemini (@google/generative-ai), Kling API, Tesseract.js, face-api, Google Cloud Storage, Google APIs / Auth, PyTorch + CUDA, Diffusers, Transformers, Accelerate, Stable Video Diffusion, Hugging Face, edge-tts, FFmpeg",
  },
  {
    categoryKey: "data",
    items:
      "PostgreSQL (pg), Microsoft SQL Server (Octopus), MySQL, Redis, Drizzle ORM + migrations, Entity Framework 6, WebSocket, workers, queues, .env files",
  },
  {
    categoryKey: "payments",
    items:
      "Stripe, Stripe.net, PayPal, Wave, Flutterwave, Twilio, OAuth, Google APIs, JWT, Daily.co, SendGrid, Nodemailer, IMAP",
  },
  {
    categoryKey: "business",
    items:
      "date-fns / date-fns-tz, docxtemplater / mammoth (Word), adm-zip / pizzip, sanitize-html / cheerio, geoip-lite, crypto-js, currency-codes",
  },
  {
    categoryKey: "devops",
    items:
      "TypeScript, tsx / esbuild, PostCSS / Autoprefixer, Git, Docker, CI/CD, IIS, monitoring, tests, Postman, Streamlit, RunPod, Node production deploy (crm.synergiemarketingroup.fr)",
  },
] as const;

const techCategoryLabels = {
  fr: {
    frontend: "Frontend Web",
    dotnet: "Application .NET",
    backend: "Backend Node.js",
    mobile: "Mobile",
    whatsapp: "WhatsApp & automatisation",
    ai: "IA, OCR & cloud",
    data: "Données & infra",
    payments: "Paiements & intégrations",
    business: "Libs métier",
    devops: "DevOps & outils",
  },
  en: {
    frontend: "Web Frontend",
    dotnet: ".NET Application",
    backend: "Node.js Backend",
    mobile: "Mobile",
    whatsapp: "WhatsApp & Automation",
    ai: "AI, OCR & Cloud",
    data: "Data & Infrastructure",
    payments: "Payments & Integrations",
    business: "Business Libraries",
    devops: "DevOps & Tools",
  },
} as const;

function buildTechSkills(locale: Locale) {
  return techSkillsShared.map((skill) => ({
    category: techCategoryLabels[locale][skill.categoryKey],
    items: skill.items,
  }));
}

const fr: Dictionary = {
  nav: [
    { href: "/", label: "Accueil" },
    { href: "/about", label: "À propos" },
    { href: "/projects", label: "Projets" },
  ],
  founder: "Fondateur de l'entreprise AI & ClairData Solutions",
  heroLead:
    "Solutions data, IA et web pour accélérer la transformation numérique des entreprises.",
  typewriter: [
    "Data Science",
    "Développement Web",
    "Intelligence Artificielle",
    "Automatisation & Analyse de données",
  ],
  ctaProjects: "Voir mes projets",
  ctaExpertise: "Domaines d'expertise",
  home: {
    expertiseTitle: "Mes domaines d'expertise",
    expertiseSubtitle:
      "Des solutions data, IA et web conçues pour générer de la valeur métier.",
    skillsTitle: "Compétences techniques",
    languagesTitle: "Langages",
    visualizationTitle: "Visualisation",
    cloudTitle: "Cloud & Collaboration",
    highlightsTitle: "Réalisations récentes",
    discoverTitle: "Découvrir mes projets",
    discoverText:
      "Data/IA, plateformes métier, CRM, automatisation WhatsApp et solutions IA appliquées.",
    discoverCta: "Voir le portfolio",
  },
  about: {
    title: "À propos de moi",
    subtitle:
      "Data Scientist, développeur full-stack et spécialiste IA & automatisation.",
    educationTitle: "Éducation",
    domainsTitle: "Domaines d'intervention",
    domainsSubtitle:
      "Data, IA, web, mobile et automatisation — de l'idée à la production.",
    softSkillsTitle: "Compétences comportementales",
    intro: [
      "Je suis Alioune Gaye, Data Scientist, statisticien et développeur full-stack orienté produits IA, automatisation métier et plateformes web/mobiles.",
      "J'interviens de bout en bout : cadrage du besoin, architecture technique, développement, déploiement et amélioration continue.",
      "Mon objectif est de transformer la donnée en valeur métier à travers des solutions concrètes, robustes, performantes et évolutives.",
    ],
    education: [
      "Master en Statistique, Modélisation et Science des données – Université Claude Bernard Lyon 1 (Bac +5)",
      "Formation Développeur Full-Stack : applications web, API, bases de données et bonnes pratiques de production",
    ],
    domains: [
      {
        category: "Data Science & Analytics",
        items: [
          "Analyse exploratoire, statistique avancée et modélisation prédictive pour transformer la donnée en insights actionnables",
          "Traitement de données complexes : nettoyage, feature engineering, séries temporelles et qualité des jeux de données",
          "Visualisation, reporting et tableaux de bord décisionnels (Power BI, Streamlit, dashboards sur mesure)",
        ],
      },
      {
        category: "IA & Machine Learning",
        items: [
          "Conception, entraînement et optimisation de modèles ML / DL (classification, régression, NLP, vision)",
          "IA appliquée : RAG, OCR, LLM et automatisation de processus sur données structurées et non structurées",
          "Déploiement et industrialisation data/IA en production (API, pipelines, monitoring, MLOps léger)",
        ],
      },
      {
        category: "Développement Web",
        items: [
          "Applications full-stack modernes (React, Next.js, Vite, TypeScript) avec UI soignée et performances élevées",
          "APIs REST sécurisées, authentification (JWT, sessions, OAuth) et intégrations métier (paiements, mails, WhatsApp)",
          "CRM, plateformes métier et outils collaboratifs : dashboards, temps réel (WebSocket), exports PDF/Excel",
        ],
      },
      {
        category: "Développement Mobile",
        items: [
          "Applications iOS / Android avec React Native, Expo et Flutter",
          "Expériences mobiles connectées au backend (API, auth sécurisée, notifications, WebView)",
          "Publication et industrialisation mobile (EAS Build, stores, configuration multi-environnements)",
        ],
      },
      {
        category: "Automatisation & intégrations",
        items: [
          "Automatisation WhatsApp, workers, files d'attente (Bull/BullMQ) et tâches planifiées",
          "Intégrations cloud et services tiers : Stripe, Twilio, Google APIs, SendGrid, stockage cloud",
          "Architecture .NET / Node.js pour systèmes métier existants (ASP.NET MVC, SQL Server, IIS)",
        ],
      },
    ],
    softSkills: [
      "Communication claire, esprit d'équipe et collaboration transverse",
      "Rigueur, ownership, fiabilité en production",
      "Capacité de vulgarisation, pédagogie et accompagnement des utilisateurs",
      "Résolution de problèmes complexes et prise de décision orientée impact",
    ],
  },
  projectsPage: {
    title: "Mes projets",
    subtitle:
      "Portfolio structuré : Data/IA, produits digitaux et plateformes métier.",
  },
  footer: { contacts: "Mes contacts" },
  services: [
    {
      icon: "chart",
      title: "Data Science & Analytics",
      description:
        "Accompagnement complet en data science : nettoyage et préparation des données, création et optimisation de modèles Machine Learning et Deep Learning, évaluation des performances, visualisation des KPIs et déploiement en production de solutions prédictives actionnables.",
    },
    {
      icon: "brain",
      title: "IA Générative & Prédictive",
      description:
        "LLM, RAG, OCR et modèles ML/DL pour automatiser les tâches métier et améliorer la performance opérationnelle.",
    },
    {
      icon: "cog",
      title: "API & Automatisation",
      description:
        "Conception d'API robustes et workflows automatisés (CRON, workers, intégrations tierces, notifications).",
    },
    {
      icon: "server",
      title: "Développement Backend",
      description:
        "Node.js, Express, TypeScript, Django, PostgreSQL/SQL Server, authentification sécurisée et services temps réel.",
    },
    {
      icon: "layout",
      title: "Frontend Web & Mobile",
      description:
        "React, Next.js, Vite, Tailwind, shadcn/ui, React Native, Expo et Flutter pour web, Android et iOS.",
    },
    {
      icon: "puzzle",
      title: "Intégrations Métier",
      description:
        "WhatsApp, OAuth, Google APIs, SendGrid/Nodemailer, paiements (Stripe, PayPal, Wave), PDF/CSV/FEC/SEPA.",
    },
    {
      icon: "dashboard",
      title: "Dashboards & Pilotage",
      description:
        "Power BI, Streamlit et dashboards web sur mesure pour suivre ventes, productivité, recrutement et finance.",
    },
    {
      icon: "database",
      title: "Architecture Data",
      description:
        "Conception de schémas, migrations, ETL, qualité des données et optimisation SQL pour des systèmes fiables.",
    },
    {
      icon: "graduation",
      title: "Formation & Mentorat",
      description:
        "Accompagnement sur mesure en développement full-stack, data/IA, bonnes pratiques projet et montée en compétence.",
    },
    {
      icon: "building",
      title: "Solutions CRM Métier",
      description:
        "CRM adaptés au terrain : prospects, ventes, commissions, recrutement, facturation et suivi opérationnel.",
    },
    {
      icon: "cloud",
      title: "Cloud, DevOps & Qualité",
      description:
        "CI/CD, conteneurisation, monitoring, sécurité, performance et fiabilisation des applications en production.",
    },
    {
      icon: "tool",
      title: "Conseil & Cadrage Produit",
      description:
        "Audit fonctionnel/technique, priorisation roadmap, définition MVP et architecture pour livrer plus vite.",
    },
  ],
  highlights: [
    {
      title: "CRM Synergie Marketing Group",
      description:
        "CRM métier complet (prospects, clients, ventes, commissions) — Node.js, React, PostgreSQL, WebSocket.",
    },
    {
      title: "API OCR & LLM Immobilier",
      description:
        "Extraction, validation et structuration de documents administratifs (CNI, bulletins, contrats).",
    },
    {
      title: "Agent IA Juridique Multilingue",
      description:
        "Assistant RAG français/arabe (OpenAI + FAISS) pour interroger une base documentaire interne.",
    },
  ],
  projectSections: [
    {
      id: "data-ia",
      title: "Projets Data & IA",
      projects: [
        {
          title: "Détection de la Maladie d'Alzheimer",
          description:
            "Deep Learning (VGG19, ResNet50) sur IRM pour détecter les stades de démence.",
          image: "/Alzeimer.PNG",
          link: {
            label: "Rapport",
            href: "https://view.officeapps.live.com/op/view.aspx?src=https://raw.githubusercontent.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/refs/heads/master/Detection_Alzheimer_Deep_Learning.docx",
          },
          tags: ["Deep Learning", "Vision"],
        },
        {
          title: "Détection du Cancer du Sein",
          description:
            "Classification échographique des masses mammaires (bénin, malin, normal).",
          image: "/cancer.PNG",
          link: {
            label: "Rapport",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_Cancer_du_sein.pdf",
          },
          tags: ["ML", "Santé"],
        },
        {
          title: "Détection de Fraude Bancaire",
          description:
            "Classification des transactions frauduleuses via modèles supervisés.",
          image: "/carte.PNG",
          link: {
            label: "Rapport",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_detection_fraude.pdf",
          },
          tags: ["ML", "Finance"],
        },
        {
          title: "Analyse des Risques de Crédit",
          description: "Scoring de solvabilité et prévision du risque client par ML.",
          image: "/credi.jpg",
          link: {
            label: "Application",
            href: "https://risquedecreditsclients.streamlit.app/",
          },
          tags: ["Streamlit", "Scoring"],
        },
        {
          title: "Tableau de Bord RH",
          description:
            "Dashboard interactif pour analyser attrition, performance et démographie RH.",
          image: "/RH.PNG",
          link: {
            label: "Application",
            href: "https://applicationtableaudebordanalyserh.streamlit.app/",
          },
          tags: ["Dashboard", "RH"],
        },
        {
          title: "SO2 et risque de cancer du poumon",
          description:
            "Étude sur la relation entre l'exposition au SO2 et le risque de cancer du poumon chez les travailleurs des usines de pâtes et papiers. Analyses statistiques, revue de littérature et enjeux éthiques des données de santé.",
          link: {
            label: "Consulter le rapport",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_Complet_Cancer_Poumon_SO2%202.pdf",
          },
          tags: ["Statistiques", "Santé"],
        },
        {
          title: "Analyse et typologie des pays",
          description:
            "Analyse des indicateurs de développement durable : préparation des données, ACP, K-means, analyse des clusters et recommandations.",
          link: {
            label: "Description du projet",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Description_Projet_Developpement_Durable.docx",
          },
          tags: ["ACP", "Clustering"],
        },
      ],
    },
    {
      id: "platforms",
      title: "Plateformes & automatisation",
      projects: [
        {
          title: "WaaW — Plateforme Social + WhatsApp",
          description:
            "Plateforme web de marketing multicanal : publication réseaux sociaux, OAuth, WhatsApp Web, diffusion en masse, statistiques et génération vidéo marketing.",
          images: ["/waaw-login.png", "/waaw-home.png"],
          link: { label: "Accéder à l'application", href: "https://www.waaw.cloud/" },
          tags: ["Node.js", "Expo", "WhatsApp", "IA"],
          details: [
            {
              label: "Vision",
              text: "Centraliser création, organisation et diffusion marketing multicanal depuis un seul espace.",
            },
            {
              label: "Focus",
              text: "WhatsApp Web, historique complet, insights analytiques et workflow vidéo automatisé.",
            },
          ],
        },
        {
          title: "Vetafrik — Site vitrine & serveur WhatsApp",
          description:
            "Vitrine commerciale nutrition animale avec prise de commande via WhatsApp et génération automatique de bons PDF.",
          image: "/veta.png",
          link: { label: "Accéder au site", href: "https://vetafrik.com/fr" },
          tags: ["Next.js", "SQL Server", "WhatsApp"],
        },
        {
          title: "API OCR & LLM pour documents immobiliers",
          description:
            "Extraction automatique de données structurées à partir de PDF et images grâce à l'OCR et aux LLM.",
          image: "/api_ocr.png",
          tags: ["OCR", "LLM", "API"],
        },
        {
          title: "Agent IA Juridique Multilingue",
          description:
            "Assistant IA bilingue (français/arabe) basé sur RAG, embeddings FAISS et OpenAI pour répondre à des questions juridiques.",
          image: "/ai_juridique.png",
          tags: ["RAG", "OpenAI", "NLP"],
        },
      ],
    },
    {
      id: "crm",
      title: "Plateforme CRM métier",
      projects: [
        {
          title: "CRM Métier Full-Stack — Vente Terrain / Télécom",
          description:
            "CRM complet : cycle client, commissions multi-systèmes, recrutement, facturation/comptabilité, messagerie interne et analytics.",
          image: "/crm.png",
          tags: ["React", "Node.js", "PostgreSQL", "WebSocket"],
          details: [
            {
              label: "Utilité",
              text: "Centraliser l'activité commerciale de prospect à facturation avec traçabilité et audit.",
            },
            {
              label: "Stack",
              text: "React 18, TypeScript, Vite, Node.js, Express, PostgreSQL, Drizzle ORM, WebSocket.",
            },
          ],
        },
      ],
    },
  ],
  techSkills: buildTechSkills("fr"),
  languages: [
    { group: "Data & IA", items: "Python, R, SQL, Stata" },
    { group: "Web full-stack", items: "TypeScript, JavaScript, HTML / CSS" },
    { group: "Backend & mobile", items: "C# (.NET), Dart (Flutter), Node.js runtime" },
    { group: "Systèmes & scripts", items: "C++, Bash, PowerShell, T-SQL" },
  ],
  tools: [
    { group: "BI & reporting", items: "Power BI, Tableau" },
    { group: "Charts & cartographie", items: "Recharts, Leaflet / React-Leaflet" },
    { group: "Dashboards & UI data", items: "Streamlit, Shiny, shadcn/ui" },
    { group: "Cloud providers", items: "Azure, GCP, AWS, Google Cloud Storage, RunPod" },
    { group: "Collaboration", items: "GitHub, Postman, Notion, Jira" },
    { group: "Plateformes IA", items: "Hugging Face, OpenAI, Google AI Studio" },
  ],
};

const en: Dictionary = {
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
  ],
  founder: "Founder of AI & ClairData Solutions",
  heroLead:
    "Data, AI and web solutions to accelerate digital transformation for businesses.",
  typewriter: [
    "Data Science",
    "Web Development",
    "Artificial Intelligence",
    "Automation & Data Analytics",
  ],
  ctaProjects: "View my projects",
  ctaExpertise: "Areas of expertise",
  home: {
    expertiseTitle: "My areas of expertise",
    expertiseSubtitle:
      "Data, AI and web solutions designed to deliver real business value.",
    skillsTitle: "Technical skills",
    languagesTitle: "Languages",
    visualizationTitle: "Visualization",
    cloudTitle: "Cloud & Collaboration",
    highlightsTitle: "Recent work",
    discoverTitle: "Explore my projects",
    discoverText:
      "Data/AI, business platforms, CRM, WhatsApp automation and applied AI solutions.",
    discoverCta: "View portfolio",
  },
  about: {
    title: "About me",
    subtitle:
      "Data Scientist, full-stack developer and AI & automation specialist.",
    educationTitle: "Education",
    domainsTitle: "Areas of focus",
    domainsSubtitle:
      "Data, AI, web, mobile and automation — from idea to production.",
    softSkillsTitle: "Soft skills",
    intro: [
      "I am Alioune Gaye, a Data Scientist, statistician and full-stack developer focused on AI products, business automation and web/mobile platforms.",
      "I work end to end: requirements framing, technical architecture, development, deployment and continuous improvement.",
      "My goal is to turn data into business value through concrete, robust, high-performing and scalable solutions.",
    ],
    education: [
      "Master's in Statistics, Modeling and Data Science – Université Claude Bernard Lyon 1 (Bac +5)",
      "Full-Stack Developer training: web applications, APIs, databases and production best practices",
    ],
    domains: [
      {
        category: "Data Science & Analytics",
        items: [
          "Exploratory analysis, advanced statistics and predictive modeling to turn data into actionable insights",
          "Complex data processing: cleaning, feature engineering, time series and dataset quality",
          "Visualization, reporting and decision dashboards (Power BI, Streamlit, custom dashboards)",
        ],
      },
      {
        category: "AI & Machine Learning",
        items: [
          "Design, training and optimization of ML / DL models (classification, regression, NLP, vision)",
          "Applied AI: RAG, OCR, LLMs and process automation on structured and unstructured data",
          "Production deployment of data/AI solutions (APIs, pipelines, monitoring, light MLOps)",
        ],
      },
      {
        category: "Web Development",
        items: [
          "Modern full-stack applications (React, Next.js, Vite, TypeScript) with polished UI and high performance",
          "Secure REST APIs, authentication (JWT, sessions, OAuth) and business integrations (payments, email, WhatsApp)",
          "CRM, business platforms and collaborative tools: dashboards, real-time (WebSocket), PDF/Excel exports",
        ],
      },
      {
        category: "Mobile Development",
        items: [
          "iOS / Android apps with React Native, Expo and Flutter",
          "Mobile experiences connected to backends (APIs, secure auth, notifications, WebView)",
          "Mobile release and industrialization (EAS Build, stores, multi-environment setup)",
        ],
      },
      {
        category: "Automation & Integrations",
        items: [
          "WhatsApp automation, workers, queues (Bull/BullMQ) and scheduled jobs",
          "Cloud and third-party integrations: Stripe, Twilio, Google APIs, SendGrid, cloud storage",
          ".NET / Node.js architecture for existing business systems (ASP.NET MVC, SQL Server, IIS)",
        ],
      },
    ],
    softSkills: [
      "Clear communication, teamwork and cross-functional collaboration",
      "Rigor, ownership and production reliability",
      "Ability to explain complex topics and support end users",
      "Complex problem-solving and impact-driven decision making",
    ],
  },
  projectsPage: {
    title: "My projects",
    subtitle:
      "Structured portfolio: Data/AI, digital products and business platforms.",
  },
  footer: { contacts: "Contact" },
  services: [
    {
      icon: "chart",
      title: "Data Science & Analytics",
      description:
        "End-to-end data science support: data cleaning and preparation, ML and Deep Learning model design and optimization, performance evaluation, KPI visualization and production deployment of actionable predictive solutions.",
    },
    {
      icon: "brain",
      title: "Generative & Predictive AI",
      description:
        "LLMs, RAG, OCR and ML/DL models to automate business tasks and improve operational performance.",
    },
    {
      icon: "cog",
      title: "API & Automation",
      description:
        "Robust API design and automated workflows (CRON, workers, third-party integrations, notifications).",
    },
    {
      icon: "server",
      title: "Backend Development",
      description:
        "Node.js, Express, TypeScript, Django, PostgreSQL/SQL Server, secure authentication and real-time services.",
    },
    {
      icon: "layout",
      title: "Web & Mobile Frontend",
      description:
        "React, Next.js, Vite, Tailwind, shadcn/ui, React Native, Expo and Flutter for web, Android and iOS.",
    },
    {
      icon: "puzzle",
      title: "Business Integrations",
      description:
        "WhatsApp, OAuth, Google APIs, SendGrid/Nodemailer, payments (Stripe, PayPal, Wave), PDF/CSV/FEC/SEPA.",
    },
    {
      icon: "dashboard",
      title: "Dashboards & Reporting",
      description:
        "Power BI, Streamlit and custom web dashboards to track sales, productivity, recruiting and finance.",
    },
    {
      icon: "database",
      title: "Data Architecture",
      description:
        "Schema design, migrations, ETL, data quality and SQL optimization for reliable systems.",
    },
    {
      icon: "graduation",
      title: "Training & Mentoring",
      description:
        "Tailored coaching in full-stack development, data/AI, project best practices and skill building.",
    },
    {
      icon: "building",
      title: "Business CRM Solutions",
      description:
        "Field-ready CRMs: prospects, sales, commissions, recruiting, billing and operational follow-up.",
    },
    {
      icon: "cloud",
      title: "Cloud, DevOps & Quality",
      description:
        "CI/CD, containerization, monitoring, security, performance and production hardening.",
    },
    {
      icon: "tool",
      title: "Product Consulting & Framing",
      description:
        "Functional/technical audits, roadmap prioritization, MVP definition and architecture to ship faster.",
    },
  ],
  highlights: [
    {
      title: "CRM Synergie Marketing Group",
      description:
        "Full business CRM (prospects, clients, sales, commissions) — Node.js, React, PostgreSQL, WebSocket.",
    },
    {
      title: "Real-Estate OCR & LLM API",
      description:
        "Extraction, validation and structuring of administrative documents (ID cards, payslips, contracts).",
    },
    {
      title: "Multilingual Legal AI Agent",
      description:
        "French/Arabic RAG assistant (OpenAI + FAISS) to query an internal document knowledge base.",
    },
  ],
  projectSections: [
    {
      id: "data-ia",
      title: "Data & AI Projects",
      projects: [
        {
          title: "Alzheimer's Disease Detection",
          description:
            "Deep Learning (VGG19, ResNet50) on MRI scans to detect dementia stages.",
          image: "/Alzeimer.PNG",
          link: {
            label: "Report",
            href: "https://view.officeapps.live.com/op/view.aspx?src=https://raw.githubusercontent.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/refs/heads/master/Detection_Alzheimer_Deep_Learning.docx",
          },
          tags: ["Deep Learning", "Vision"],
        },
        {
          title: "Breast Cancer Detection",
          description:
            "Ultrasound classification of breast masses (benign, malignant, normal).",
          image: "/cancer.PNG",
          link: {
            label: "Report",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_Cancer_du_sein.pdf",
          },
          tags: ["ML", "Healthcare"],
        },
        {
          title: "Bank Fraud Detection",
          description:
            "Classification of fraudulent transactions using supervised models.",
          image: "/carte.PNG",
          link: {
            label: "Report",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_detection_fraude.pdf",
          },
          tags: ["ML", "Finance"],
        },
        {
          title: "Credit Risk Analysis",
          description:
            "Solvency scoring and customer risk forecasting with ML.",
          image: "/credi.jpg",
          link: {
            label: "Application",
            href: "https://risquedecreditsclients.streamlit.app/",
          },
          tags: ["Streamlit", "Scoring"],
        },
        {
          title: "HR Dashboard",
          description:
            "Interactive dashboard to analyze attrition, performance and HR demographics.",
          image: "/RH.PNG",
          link: {
            label: "Application",
            href: "https://applicationtableaudebordanalyserh.streamlit.app/",
          },
          tags: ["Dashboard", "HR"],
        },
        {
          title: "SO2 and Lung Cancer Risk",
          description:
            "Study of the relationship between SO2 exposure and lung cancer risk among pulp and paper mill workers. Statistical analyses, literature review and ethical considerations around health data.",
          link: {
            label: "View report",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_Complet_Cancer_Poumon_SO2%202.pdf",
          },
          tags: ["Statistics", "Healthcare"],
        },
        {
          title: "Country Analysis & Typology",
          description:
            "Analysis of sustainable development indicators: data preparation, PCA, K-means, cluster analysis and recommendations.",
          link: {
            label: "Project description",
            href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Description_Projet_Developpement_Durable.docx",
          },
          tags: ["PCA", "Clustering"],
        },
      ],
    },
    {
      id: "platforms",
      title: "Platforms & Automation",
      projects: [
        {
          title: "WaaW — Social + WhatsApp Platform",
          description:
            "Multichannel marketing web platform: social publishing, OAuth, WhatsApp Web, mass broadcasting, analytics and marketing video generation.",
          images: ["/waaw-login.png", "/waaw-home.png"],
          link: { label: "Open application", href: "https://www.waaw.cloud/" },
          tags: ["Node.js", "Expo", "WhatsApp", "AI"],
          details: [
            {
              label: "Vision",
              text: "Centralize multichannel marketing creation, organization and distribution in one place.",
            },
            {
              label: "Focus",
              text: "WhatsApp Web, full history, analytical insights and automated video workflow.",
            },
          ],
        },
        {
          title: "Vetafrik — Showcase Site & WhatsApp Server",
          description:
            "Animal nutrition commercial showcase with WhatsApp ordering and automatic PDF voucher generation.",
          image: "/veta.png",
          link: { label: "Visit website", href: "https://vetafrik.com/fr" },
          tags: ["Next.js", "SQL Server", "WhatsApp"],
        },
        {
          title: "OCR & LLM API for Real-Estate Documents",
          description:
            "Automatic extraction of structured data from PDFs and images using OCR and LLMs.",
          image: "/api_ocr.png",
          tags: ["OCR", "LLM", "API"],
        },
        {
          title: "Multilingual Legal AI Agent",
          description:
            "Bilingual AI assistant (French/Arabic) based on RAG, FAISS embeddings and OpenAI for legal Q&A.",
          image: "/ai_juridique.png",
          tags: ["RAG", "OpenAI", "NLP"],
        },
      ],
    },
    {
      id: "crm",
      title: "Business CRM Platform",
      projects: [
        {
          title: "Full-Stack Business CRM — Field Sales / Telecom",
          description:
            "Complete CRM: customer lifecycle, multi-system commissions, recruiting, billing/accounting, internal messaging and analytics.",
          image: "/crm.png",
          tags: ["React", "Node.js", "PostgreSQL", "WebSocket"],
          details: [
            {
              label: "Value",
              text: "Centralize commercial activity from prospect to invoice with full traceability and audit.",
            },
            {
              label: "Stack",
              text: "React 18, TypeScript, Vite, Node.js, Express, PostgreSQL, Drizzle ORM, WebSocket.",
            },
          ],
        },
      ],
    },
  ],
  techSkills: buildTechSkills("en"),
  languages: [
    { group: "Data & AI", items: "Python, R, SQL, Stata" },
    { group: "Full-stack web", items: "TypeScript, JavaScript, HTML / CSS" },
    { group: "Backend & mobile", items: "C# (.NET), Dart (Flutter), Node.js runtime" },
    { group: "Systems & scripting", items: "C++, Bash, PowerShell, T-SQL" },
  ],
  tools: [
    { group: "BI & reporting", items: "Power BI, Tableau" },
    { group: "Charts & mapping", items: "Recharts, Leaflet / React-Leaflet" },
    { group: "Dashboards & data UI", items: "Streamlit, Shiny, shadcn/ui" },
    { group: "Cloud providers", items: "Azure, GCP, AWS, Google Cloud Storage, RunPod" },
    { group: "Collaboration", items: "GitHub, Postman, Notion, Jira" },
    { group: "AI platforms", items: "Hugging Face, OpenAI, Google AI Studio" },
  ],
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };
