export const siteConfig = {
  name: "Alioune Gaye",
  title: "Data Scientist & Full-Stack AI Developer",
  tagline: "Data Workers",
  founder: "Fondateur de l'entreprise AI & ClairData Solutions",
  description:
    "Portfolio d'Alioune Gaye — Data Scientist, développeur full-stack et expert IA. Solutions data, web, mobile et automatisation métier.",
  profileImage:
    "https://raw.githubusercontent.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/master/dv_lottery.jpg",
  email: "aliounegaye911@gmail.com",
  linkedin: "https://www.linkedin.com/in/alioune-gaye-1a5161172/",
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/projects", label: "Projets" },
];

export const typewriterTexts = [
  "Data Science",
  "Développement Web",
  "Intelligence Artificielle",
  "Automatisation & Analyse de données",
];

export const services = [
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
];

export const highlights = [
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
];

export type Project = {
  title: string;
  description: string;
  image?: string;
  images?: string[];
  link?: { label: string; href: string };
  tags?: string[];
  details?: { label: string; text: string }[];
};

export const projectSections = [
  {
    id: "data-ia",
    title: "Projets Data & IA",
    projects: [
      {
        title: "Détection de la Maladie d'Alzheimer",
        description: "Deep Learning (VGG19, ResNet50) sur IRM pour détecter les stades de démence.",
        image: "/Alzeimer.PNG",
        link: {
          label: "Rapport",
          href: "https://view.officeapps.live.com/op/view.aspx?src=https://raw.githubusercontent.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/refs/heads/master/Detection_Alzheimer_Deep_Learning.docx",
        },
        tags: ["Deep Learning", "Vision"],
      },
      {
        title: "Détection du Cancer du Sein",
        description: "Classification échographique des masses mammaires (bénin, malin, normal).",
        image: "/cancer.PNG",
        link: {
          label: "Rapport",
          href: "https://github.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/blob/master/Rapport_Cancer_du_sein.pdf",
        },
        tags: ["ML", "Santé"],
      },
      {
        title: "Détection de Fraude Bancaire",
        description: "Classification des transactions frauduleuses via modèles supervisés.",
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
        link: { label: "Application", href: "https://risquedecreditsclients.streamlit.app/" },
        tags: ["Streamlit", "Scoring"],
      },
      {
        title: "Tableau de Bord RH",
        description: "Dashboard interactif pour analyser attrition, performance et démographie RH.",
        image: "/RH.PNG",
        link: { label: "Application", href: "https://applicationtableaudebordanalyserh.streamlit.app/" },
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
    ] as Project[],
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
          { label: "Vision", text: "Centraliser création, organisation et diffusion marketing multicanal depuis un seul espace." },
          { label: "Focus", text: "WhatsApp Web, historique complet, insights analytiques et workflow vidéo automatisé." },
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
        description: "Extraction automatique de données structurées à partir de PDF et images grâce à l'OCR et aux LLM.",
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
    ] as Project[],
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
          { label: "Utilité", text: "Centraliser l'activité commerciale de prospect à facturation avec traçabilité et audit." },
          { label: "Stack", text: "React 18, TypeScript, Vite, Node.js, Express, PostgreSQL, Drizzle ORM, WebSocket." },
        ],
      },
    ] as Project[],
  },
];

export const aboutContent = {
  intro: [
    "Je suis Alioune Gaye, Data Scientist, statisticien et développeur full-stack orienté produits IA, automatisation métier et plateformes web/mobiles.",
    "J'interviens de bout en bout : cadrage du besoin, architecture technique, développement, déploiement et amélioration continue.",
    "Mon objectif est de transformer la donnée en valeur métier à travers des solutions concrètes, robustes, performantes et évolutives.",
  ],
  education: [
    "Master en Statistique, Modélisation et Science des données – Université Claude Bernard Lyon 1 (Bac +5)",
    "Formation Développeur Full-Stack : applications web, API, bases de données et bonnes pratiques de production",
  ],
  internship: {
    logo: "/LOGO.png",
    title: "Expérience de fin d'études (UCBL)",
    items: [
      "Stage Master 2 SMSD au laboratoire Institut Lumière Matière (ILM), équipe FENNEC — Villeurbanne, France",
      "Sujet : validation d'une approche TRF + IA pour la surveillance en temps réel des polluants dans les effluents industriels et municipaux",
      "Contributions : analyse de données spectrales, pipelines Machine Learning et Deep Learning (CNN) pour identification et quantification",
      "Outils : Python, R, Streamlit, classification, automatisation de protocoles",
      "Impact : résultats prometteurs pour l'aide à la décision environnementale en temps réel",
    ],
  },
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
  techSkills: [
    {
      category: "Frontend Web",
      items:
        "React 18/19 + TypeScript, Vite, CRA, Next.js, Wouter, React Router, TanStack Query (+ Virtual), React Hook Form + Zod, Tailwind, shadcn/ui (Radix), Framer Motion, Recharts, Leaflet / React-Leaflet, Lucide / React Icons, TipTap, Uppy, Daily.co (visioconférence), html2canvas / html2pdf / jsPDF, Tesseract.js, face-api, Axios, i18next, xlsx, currency-codes, Bootstrap 3, jQuery",
    },
    {
      category: "Application .NET",
      items:
        "ASP.NET MVC 5 (.NET Framework 4.7.2), Entity Framework 6, IIS / IIS Express, JWT, Newtonsoft.Json, iText, Rotativa (PDF), Stripe.net, Twilio, Flutterwave",
    },
    {
      category: "Backend Node.js",
      items:
        "Node.js, Express (+ Express 5), TypeScript, Passport.js (auth locale), express-session, connect-pg-simple, Drizzle ORM + Drizzle Kit, bcryptjs, Zod, Joi, Multer / express-fileupload, Nodemailer + SendGrid, node-cron, Sharp, PDFKit / pdf-parse / pdfjs-dist / Puppeteer, xlsx / PapaParse, IMAP (imap-simple), WebSocket (ws), Redis, Bull / BullMQ, compression, cookie-parser, dotenv, Django, APIs REST",
    },
    {
      category: "Mobile",
      items: "Expo 53, React Native 0.79, Flutter (Android/iOS), expo-secure-store, WebView, EAS Build",
    },
    {
      category: "WhatsApp & automatisation",
      items:
        "whatsapp-web.js, whatsapp-server (Express, BullMQ, ioredis, node-cron, PDFKit), whatsapp-invoice-worker (mssql, PDFKit), Passport Telegram",
    },
    {
      category: "IA, OCR & cloud",
      items:
        "ML, DL, NLP, Vision, RAG, FAISS, OpenAI, Google Gemini (@google/generative-ai), Kling API, Tesseract.js, face-api, Google Cloud Storage, Google APIs / Auth, PyTorch + CUDA, Diffusers, Transformers, Accelerate, Stable Video Diffusion, Hugging Face, edge-tts, FFmpeg",
    },
    {
      category: "Données & infra",
      items:
        "PostgreSQL (pg), Microsoft SQL Server (Octopus), MySQL, Redis, Drizzle ORM + migrations, Entity Framework 6, WebSocket, workers, files d'attente, fichiers .env",
    },
    {
      category: "Paiements & intégrations",
      items:
        "Stripe, Stripe.net, PayPal, Wave, Flutterwave, Twilio, OAuth, Google APIs, JWT, Daily.co, SendGrid, Nodemailer, IMAP",
    },
    {
      category: "Libs métier",
      items:
        "date-fns / date-fns-tz, docxtemplater / mammoth (Word), adm-zip / pizzip, sanitize-html / cheerio, geoip-lite, crypto-js, currency-codes",
    },
    {
      category: "DevOps & outils",
      items:
        "TypeScript, tsx / esbuild, PostCSS / Autoprefixer, Git, Docker, CI/CD, IIS, monitoring, tests, Postman, Streamlit, RunPod, déploiement Node (crm.synergiemarketingroup.fr)",
    },
  ],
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
