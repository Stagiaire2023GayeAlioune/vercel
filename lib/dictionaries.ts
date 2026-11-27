import type { Project } from "./data";

export type Locale = "fr" | "en";

export type Dictionary = {
  nav: { href: string; label: string }[];
  founder: string;
  heroLead: string;
  typewriter: string[];
  ctaProjects: string;
  ctaExpertise: string;
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    roleLabel: string;
    scopeLabel: string;
    openLabel: string;
    items: {
      id: string;
      name: string;
      kicker: string;
      company: string;
      contact?: { label: string; href: string };
      role: string;
      status: string;
      live: boolean;
      summary: string;
      points: string[];
      stack: string[];
      href?: string;
      links?: { label: string; href: string }[];
    }[];
  };
  home: {
    expertiseTitle: string;
    expertiseSubtitle: string;
    skillsTitle: string;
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
  ocr: {
    eyebrow: string;
    title: string;
    lead: string;
    play: string;
    pause: string;
    replay: string;
    sceneLabel: string;
    live: string;
    write: string;
    back: string;
    scenes: { kicker: string; title: string; text: string }[];
    blocks: { title: string; text: string }[];
  };
  techSkills: { category: string; items: string }[];
};

const techSkillsShared = [
  {
    categoryKey: "languages",
    items: "Python, R, SQL, Stata, TypeScript, JavaScript, C#, Dart",
  },
  {
    categoryKey: "interfaces",
    items: "React, Next.js, Tailwind, Flutter, Expo",
  },
  {
    categoryKey: "backend",
    items: "Node.js, ASP.NET, Django, PostgreSQL, SQL Server, Redis",
  },
  {
    categoryKey: "dataAi",
    items: "Power BI, Tableau, Streamlit, OpenAI, PyTorch, Hugging Face",
  },
  {
    categoryKey: "integrations",
    items: "WhatsApp, Stripe, PayPal, Wave, Qonto, Stancer",
  },
  {
    categoryKey: "production",
    items: "Git, Docker, CI/CD, IIS, Azure, AWS, GCP",
  },
] as const;

const techCategoryLabels = {
  fr: {
    languages: "Langages",
    interfaces: "Interfaces",
    backend: "Backend et données",
    dataAi: "Data et IA",
    integrations: "Intégrations",
    production: "Production",
  },
  en: {
    languages: "Languages",
    interfaces: "Interfaces",
    backend: "Backend and data",
    dataAi: "Data and AI",
    integrations: "Integrations",
    production: "Production",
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
    "Je conçois des produits métier de bout en bout : CRM, plateformes marketing et applications mobiles, de l'architecture jusqu'à la production.",
  featured: {
    eyebrow: "En ligne",
    title: "Trois produits que je porte",
    subtitle:
      "Le CRM et WaaW tournent déjà en production. Narbi est en ligne, et je continue de le développer.",
    cta: "Voir ces produits",
    roleLabel: "Rôle",
    scopeLabel: "Périmètre",
    openLabel: "Voir le produit",
    items: [
      {
        id: "crm",
        name: "CRM Synergie Marketing Group",
        kicker: "Vente terrain, réseau et pilotage",
        company:
          "Synergie Marketing Group (SASU, Six-Fours-les-Plages). Président : Eric Rostand.",
        contact: {
          label: "contact@synergiemarketingroup.fr",
          href: "mailto:contact@synergiemarketingroup.fr",
        },
        role: "Conception et développement full-stack",
        status: "En production",
        live: true,
        summary:
          "CRM en production, utilisé par plusieurs centaines de vendeurs pour commercialiser les offres Free, Bouygues et SFR.",
        points: [
          "Plusieurs centaines de vendeurs actifs, sur le terrain et dans le réseau",
          "Partenaires opérateurs : Free, Bouygues et SFR",
          "Du prospect à la facture : recrutement, commissions, parrainage et tableaux de bord temps réel",
        ],
        stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSocket"],
        href: "https://crm.synergiemarketingroup.fr",
      },
      {
        id: "waaw",
        name: "WaaW",
        kicker: "Marketing multicanal pour les boutiques",
        company: "WaaW Solutions Inc., Montréal (Québec)",
        role: "Produit, architecture et évolutions",
        status: "En production",
        live: true,
        summary:
          "Plateforme en production : gestion de boutique, publication sur les réseaux, WhatsApp et vidéos marketing générées par IA.",
        points: [
          "Déjà en ligne : ventes, stock, factures et publication sur Facebook, Instagram, TikTok, YouTube, WhatsApp, LinkedIn, Snapchat et Pinterest",
          "Vidéos marketing IA déjà branchées (Sora, Kling et autres) à partir des données produit",
          "Agent IA prévu en 2027 : recommandation depuis les ventes et le stock, vidéo, publication et compte rendu",
        ],
        stack: ["ASP.NET", "Node.js", "React", "SQL Server", "Redis"],
        href: "https://www.waaw.cloud/",
      },
      {
        id: "narbi",
        name: "Narbi",
        kicker: "Application joueur et espace partenaires",
        company: "Fintech Sénégal. Licence au Sénégal.",
        role: "Application mobile, site joueur et programme partenaires",
        status: "En développement",
        live: false,
        summary:
          "Déjà en ligne, encore en développement. Application pour parier et jouer, plus un espace partenaires pour parrainer, suivre les revenus et les versements.",
        points: [
          "Paris sportifs, live, e-sport et casino, avec compte, coupon et portefeuille",
          "Espace partenaires : inscription, code promo, liens joueurs et liens partenaires",
          "Tableau de bord partenaire : statistiques, joueurs parrainés et historique des versements",
        ],
        stack: ["Flutter", "Dart", "React", "API REST"],
        links: [
          { label: "Site joueur", href: "https://narbi.sn" },
          { label: "Espace partenaires", href: "https://partenaires.narbi.sn/" },
        ],
      },
    ],
  },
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
      "Six domaines, du produit métier jusqu'à la mise en production.",
    skillsTitle: "Compétences techniques",
    highlightsTitle: "Ce que ces produits couvrent",
    discoverTitle: "Le reste du portfolio",
    discoverText:
      "Data, IA, automatisation et autres plateformes déjà livrées, à côté du CRM, de WaaW et de Narbi.",
    discoverCta: "Voir le portfolio",
  },
  about: {
    title: "À propos de moi",
    subtitle:
      "Data Scientist, développeur full-stack et spécialiste IA & automatisation.",
    educationTitle: "Éducation",
    domainsTitle: "Domaines d'expertise",
    domainsSubtitle:
      "Les mêmes six domaines, avec le détail de ce que je prends en charge.",
    softSkillsTitle: "Compétences comportementales",
    intro: [
      "Je suis Alioune Gaye, Data Scientist, statisticien et développeur full-stack. Je construis des produits IA, des automatisations métier et des plateformes web et mobiles.",
      "Je développe le CRM de Synergie Marketing Group, la plateforme de WaaW Solutions Inc. et Narbi pour Fintech Sénégal. Les deux premiers sont en production. Narbi est déjà en ligne, et je continue de le développer.",
      "J'interviens de bout en bout : cadrage, architecture, développement, déploiement et amélioration continue.",
      "Mon objectif est de transformer un besoin métier en produit fiable, rapide et utilisable au quotidien.",
    ],
    education: [
      "Master en Statistique, Modélisation et Science des données – Université Claude Bernard Lyon 1 (Bac +5)",
      "Formation Développeur Full-Stack : applications web, API, bases de données et bonnes pratiques de production",
    ],
    domains: [
      {
        category: "Produits métier",
        items: [
          "CRM, plateformes marketing et applications mobiles, conçus pour un usage quotidien",
          "Parcours complet : prospection, vente, paiement, recrutement ou espace partenaire",
          "Du cadrage au produit en ligne, puis aux évolutions",
        ],
      },
      {
        category: "Data science",
        items: [
          "Statistique, préparation des données et modèles prédictifs",
          "Scoring, segmentation et lecture des indicateurs métier",
          "Tableaux de bord pour suivre ventes, recrutement et finance",
        ],
      },
      {
        category: "IA appliquée",
        items: [
          "LLM, RAG et OCR sur des documents et des bases internes",
          "Génération de contenus marketing à partir des données produit",
          "Vision et deep learning lorsque l'image est la donnée utile",
        ],
      },
      {
        category: "Interfaces web et mobiles",
        items: [
          "Interfaces web avec React, Next.js et TypeScript",
          "Applications Android et iOS avec Flutter et Expo",
          "Parcours clairs pour vendeurs, commerçants, joueurs et partenaires",
        ],
      },
      {
        category: "API et intégrations",
        items: [
          "API Node.js et .NET, PostgreSQL et SQL Server",
          "Authentification, temps réel et files de traitement",
          "WhatsApp, paiements, e-mails et exports PDF ou Excel",
        ],
      },
      {
        category: "Mise en production",
        items: [
          "Déploiement, environnements et mises à jour sans couper le service",
          "Sécurité, performance et surveillance des applications en ligne",
          "Correction et évolution de produits déjà utilisés",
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
      "Les trois produits en ligne, puis les autres plateformes et les projets data.",
  },
  footer: { contacts: "Mes contacts" },
  services: [
    {
      icon: "building",
      title: "Produits métier",
      description:
        "CRM, plateformes marketing et applications mobiles, pensés pour les équipes qui les utilisent chaque jour.",
    },
    {
      icon: "chart",
      title: "Data science",
      description:
        "Statistique, préparation des données, modèles prédictifs et tableaux de bord pour décider sur des chiffres fiables.",
    },
    {
      icon: "brain",
      title: "IA appliquée",
      description:
        "LLM, RAG, OCR et génération de contenu, branchés sur des documents et des données réelles.",
    },
    {
      icon: "layout",
      title: "Interfaces web et mobiles",
      description:
        "React, Next.js, Flutter et Expo, pour le web, Android et iOS.",
    },
    {
      icon: "server",
      title: "API et intégrations",
      description:
        "Node.js, .NET, PostgreSQL, SQL Server, WhatsApp, paiements et échanges en temps réel.",
    },
    {
      icon: "cloud",
      title: "Mise en production",
      description:
        "Déploiement, sécurité, performance et suivi des applications déjà en service.",
    },
  ],
  highlights: [
    {
      title: "CRM Synergie Marketing Group",
      description:
        "En production. Plusieurs centaines de vendeurs, partenaires Free, Bouygues et SFR.",
    },
    {
      title: "WaaW",
      description:
        "En production. Boutique, réseaux sociaux, WhatsApp et vidéo IA. Agent IA prévu en 2027.",
    },
    {
      title: "Narbi",
      description:
        "En ligne, encore en développement. Application joueur et espace partenaires : code promo, parrainage, statistiques et versements.",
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
          title: "Vetafrik — Site vitrine & serveur WhatsApp",
          description:
            "Vitrine commerciale nutrition animale avec prise de commande via WhatsApp et génération automatique de bons PDF.",
          link: { label: "Accéder au site", href: "https://vetafrik.com/fr" },
          tags: ["Next.js", "SQL Server", "WhatsApp"],
        },
        {
          title: "OCR Imo — dossiers de prêt immobilier",
          description:
            "Mon produit, déjà ouvert aux tests et encore en développement. Il lit les pièces d'un dossier immobilier et en rend des données structurées, pour les courtiers, les agences et leurs clients.",
          image: "/api_ocr.png",
          tags: ["Produit personnel", "En test", "OCR", "LLM"],
          details: [
            {
              label: "Cibles",
              text: "Courtiers, agences immobilières et partenaires du crédit immobilier.",
            },
            {
              label: "Recherche",
              text: "Collaborateurs et partenaires de financement.",
            },
          ],
          link: { label: "Voir le film et la présentation", href: "/ocr" },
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
  ],
  techSkills: buildTechSkills("fr"),
  ocr: {
    eyebrow: "Produit personnel · en test",
    title: "OCR Imo lit un dossier de prêt immobilier.",
    lead: "Je développe ce produit. Il est déjà en ligne pour les tests, et le développement continue. Je cherche des collaborateurs et des partenaires de financement.",
    play: "Lire",
    pause: "Pause",
    replay: "Revoir",
    sceneLabel: "Scène",
    live: "Ouvrir la version de test",
    write: "Écrire pour en parler",
    back: "Retour aux projets",
    scenes: [
      {
        kicker: "Le constat",
        title: "Le dossier se relit encore à la main.",
        text: "Un courtier ou une agence ouvre plusieurs fois les mêmes pièces : identité, bulletin, avis d'imposition, relevé, compromis. La ressaisie prend du temps et laisse passer des erreurs.",
      },
      {
        kicker: "Le produit",
        title: "Un PDF ou une photo devient une fiche.",
        text: "On dépose le document. L'OCR et un modèle de langage en extraient des champs structurés, prêts à être relus ou transmis à un autre logiciel.",
      },
      {
        kicker: "Les pièces",
        title: "Les documents d'un dossier français.",
        text: "Identité, revenus, banque, logement et bien : CNI, bulletins, avis d'imposition, relevés, bail, compromis, DPE, KBIS, et d'autres pièces du parcours de prêt.",
      },
      {
        kicker: "Les espaces",
        title: "Un espace courtier, un portail client.",
        text: "Le professionnel suit le dossier. Le client dépose ses pièces de son côté. Chaque compte ne voit que ses propres documents.",
      },
      {
        kicker: "L'usage",
        title: "Une API pour les outils déjà en place.",
        text: "Le résultat n'est pas seulement un écran. Il peut alimenter le parcours de prêt, un logiciel d'agence ou celui d'un partenaire.",
      },
      {
        kicker: "Où j'en suis",
        title: "Ouvert aux tests, encore en construction.",
        text: "L'accès est chiffré, les comptes sont séparés et les données sont hébergées dans l'Union européenne. Je ne présente pas le produit comme un service déjà certifié.",
      },
      {
        kicker: "L'appel",
        title: "Collaborateurs et partenaires de financement.",
        text: "Courtiers, agences, éditeurs, investisseurs : si ce dossier vous concerne, écrivons-nous.",
      },
    ],
    blocks: [
      {
        title: "À qui il s'adresse",
        text: "Aux courtiers en prêt immobilier, aux agences qui constituent un dossier, et aux partenaires du crédit qui veulent recevoir des pièces déjà lues. Le client final dépose ses documents dans son portail.",
      },
      {
        title: "Ce qu'il fait aujourd'hui",
        text: "Dépôt de PDF et d'images, lecture des pièces courantes d'un dossier français, restitution structurée, contrôles de cohérence, espace courtier et portail client. Une API permet de brancher un logiciel existant.",
      },
      {
        title: "Ce que je cherche",
        text: "Des collaborateurs produit, métier ou technique, et des partenaires prêts à financer la suite : fiabilité de lecture, volume de dossiers et déploiement chez les premiers courtiers.",
      },
    ],
  },
};

const en: Dictionary = {
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
  ],
  founder: "Founder of AI & ClairData Solutions",
  heroLead:
    "I design business products end to end: CRM, marketing platforms and mobile apps, from architecture through production.",
  typewriter: [
    "Data Science",
    "Web Development",
    "Artificial Intelligence",
    "Automation & Data Analytics",
  ],
  ctaProjects: "View my projects",
  ctaExpertise: "Areas of expertise",
  featured: {
    eyebrow: "Live",
    title: "Three products I am carrying",
    subtitle:
      "The CRM and WaaW are already in production. Narbi is online, and I am still developing it.",
    cta: "See these products",
    roleLabel: "Role",
    scopeLabel: "Scope",
    openLabel: "Open product",
    items: [
      {
        id: "crm",
        name: "CRM Synergie Marketing Group",
        kicker: "Field sales, network and operations",
        company:
          "Synergie Marketing Group (SASU, Six-Fours-les-Plages, France). President: Eric Rostand.",
        contact: {
          label: "contact@synergiemarketingroup.fr",
          href: "mailto:contact@synergiemarketingroup.fr",
        },
        role: "Full-stack design and development",
        status: "In production",
        live: true,
        summary:
          "A production CRM used by several hundred vendors to sell Free, Bouygues and SFR offers.",
        points: [
          "Several hundred active vendors, in the field and across the network",
          "Operator partners: Free, Bouygues and SFR",
          "From prospect to invoice: recruiting, commissions, referrals and real-time dashboards",
        ],
        stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSocket"],
        href: "https://crm.synergiemarketingroup.fr",
      },
      {
        id: "waaw",
        name: "WaaW",
        kicker: "Multichannel marketing for shops",
        company: "WaaW Solutions Inc., Montreal (Quebec)",
        role: "Product, architecture and ongoing delivery",
        status: "In production",
        live: true,
        summary:
          "A production platform: shop operations, social publishing, WhatsApp and AI-generated marketing videos.",
        points: [
          "Already live: sales, stock, invoices and publishing on Facebook, Instagram, TikTok, YouTube, WhatsApp, LinkedIn, Snapchat and Pinterest",
          "AI marketing video already connected (Sora, Kling and others) from real product data",
          "AI agent planned for 2027: recommendations from sales and stock, video, publishing and a performance report",
        ],
        stack: ["ASP.NET", "Node.js", "React", "SQL Server", "Redis"],
        href: "https://www.waaw.cloud/",
      },
      {
        id: "narbi",
        name: "Narbi",
        kicker: "Player app and partner space",
        company: "Fintech Sénégal. Licensed in Senegal.",
        role: "Mobile app, player site and partner program",
        status: "In development",
        live: false,
        summary:
          "Already online, still in development. An app to bet and play, plus a partner space to refer people, track revenue and follow payouts.",
        points: [
          "Sports, live and esports betting and casino, with account, bet slip and wallet",
          "Partner space: signup, promo code, player links and partner links",
          "Partner dashboard: statistics, referred players and payout history",
        ],
        stack: ["Flutter", "Dart", "React", "API REST"],
        links: [
          { label: "Player site", href: "https://narbi.sn" },
          { label: "Partner space", href: "https://partenaires.narbi.sn/" },
        ],
      },
    ],
  },
  home: {
    expertiseTitle: "My areas of expertise",
    expertiseSubtitle:
      "Six areas, from the business product through to production.",
    skillsTitle: "Technical skills",
    highlightsTitle: "What these products cover",
    discoverTitle: "The rest of the portfolio",
    discoverText:
      "Data, AI, automation and other delivered platforms, alongside the CRM, WaaW and Narbi.",
    discoverCta: "View portfolio",
  },
  about: {
    title: "About me",
    subtitle:
      "Data Scientist, full-stack developer and AI & automation specialist.",
    educationTitle: "Education",
    domainsTitle: "Areas of expertise",
    domainsSubtitle:
      "The same six areas, with the detail of what I take on.",
    softSkillsTitle: "Soft skills",
    intro: [
      "I am Alioune Gaye, a Data Scientist, statistician and full-stack developer. I build AI products, business automation and web and mobile platforms.",
      "I build the CRM for Synergie Marketing Group, the platform for WaaW Solutions Inc. and Narbi for Fintech Sénégal. The first two are in production. Narbi is already online, and I am still developing it.",
      "I work end to end: framing, architecture, development, deployment and continuous improvement.",
      "My goal is to turn a business need into a product that is reliable, fast and usable every day.",
    ],
    education: [
      "Master's in Statistics, Modeling and Data Science – Université Claude Bernard Lyon 1 (Bac +5)",
      "Full-Stack Developer training: web applications, APIs, databases and production best practices",
    ],
    domains: [
      {
        category: "Business products",
        items: [
          "CRMs, marketing platforms and mobile apps built for daily use",
          "Full journeys: prospecting, sales, payments, recruiting or a partner space",
          "From framing to a live product, then to the next releases",
        ],
      },
      {
        category: "Data science",
        items: [
          "Statistics, data preparation and predictive models",
          "Scoring, segmentation and reading business indicators",
          "Dashboards for sales, recruiting and finance",
        ],
      },
      {
        category: "Applied AI",
        items: [
          "LLMs, RAG and OCR on documents and internal knowledge bases",
          "Marketing content generated from real product data",
          "Vision and deep learning when the useful data is an image",
        ],
      },
      {
        category: "Web and mobile interfaces",
        items: [
          "Web interfaces with React, Next.js and TypeScript",
          "Android and iOS apps with Flutter and Expo",
          "Clear journeys for vendors, shop owners, players and partners",
        ],
      },
      {
        category: "APIs and integrations",
        items: [
          "Node.js and .NET APIs, PostgreSQL and SQL Server",
          "Authentication, real-time updates and job queues",
          "WhatsApp, payments, email and PDF or Excel exports",
        ],
      },
      {
        category: "Production",
        items: [
          "Deployment, environments and updates that keep the service available",
          "Security, performance and monitoring of live applications",
          "Fixes and evolution of products people already use",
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
      "The three live products, then the other platforms and the data projects.",
  },
  footer: { contacts: "Contact" },
  services: [
    {
      icon: "building",
      title: "Business products",
      description:
        "CRMs, marketing platforms and mobile apps, designed for the teams who use them every day.",
    },
    {
      icon: "chart",
      title: "Data science",
      description:
        "Statistics, data preparation, predictive models and dashboards for decisions based on reliable numbers.",
    },
    {
      icon: "brain",
      title: "Applied AI",
      description:
        "LLMs, RAG, OCR and content generation, connected to real documents and data.",
    },
    {
      icon: "layout",
      title: "Web and mobile interfaces",
      description:
        "React, Next.js, Flutter and Expo, for web, Android and iOS.",
    },
    {
      icon: "server",
      title: "APIs and integrations",
      description:
        "Node.js, .NET, PostgreSQL, SQL Server, WhatsApp, payments and real-time updates.",
    },
    {
      icon: "cloud",
      title: "Production",
      description:
        "Deployment, security, performance and monitoring of applications already in service.",
    },
  ],
  highlights: [
    {
      title: "CRM Synergie Marketing Group",
      description:
        "In production. Several hundred vendors, with Free, Bouygues and SFR as operator partners.",
    },
    {
      title: "WaaW",
      description:
        "In production. Shop, social networks, WhatsApp and AI video. AI agent planned for 2027.",
    },
    {
      title: "Narbi",
      description:
        "Online, still in development. Player app and partner space: promo code, referrals, statistics and payouts.",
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
          title: "Vetafrik — Showcase Site & WhatsApp Server",
          description:
            "Animal nutrition commercial showcase with WhatsApp ordering and automatic PDF voucher generation.",
          link: { label: "Visit website", href: "https://vetafrik.com/fr" },
          tags: ["Next.js", "SQL Server", "WhatsApp"],
        },
        {
          title: "OCR Imo — mortgage-file reading",
          description:
            "My own product, already online for testing and still in development. It reads the documents in a property file and returns structured data for brokers, agencies and their clients.",
          image: "/api_ocr.png",
          tags: ["Own product", "In testing", "OCR", "LLM"],
          details: [
            {
              label: "Audience",
              text: "Mortgage brokers, estate agencies and property-credit partners.",
            },
            {
              label: "Looking for",
              text: "Collaborators and financing partners.",
            },
          ],
          link: { label: "Watch the film and presentation", href: "/ocr" },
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
  ],
  techSkills: buildTechSkills("en"),
  ocr: {
    eyebrow: "Own product · in testing",
    title: "OCR Imo reads a mortgage file.",
    lead: "I am building this product. It is already online for testing, and development continues. I am looking for collaborators and financing partners.",
    play: "Play",
    pause: "Pause",
    replay: "Replay",
    sceneLabel: "Scene",
    live: "Open the test version",
    write: "Write to discuss it",
    back: "Back to projects",
    scenes: [
      {
        kicker: "The problem",
        title: "The file is still retyped by hand.",
        text: "A broker or an agency opens the same papers several times: identity, payslip, tax notice, bank statement, purchase agreement. Retyping takes time and lets errors through.",
      },
      {
        kicker: "The product",
        title: "A PDF or a photo becomes a record.",
        text: "The document is uploaded. OCR and a language model extract structured fields, ready to be reviewed or sent to another system.",
      },
      {
        kicker: "The papers",
        title: "The documents in a French property file.",
        text: "Identity, income, banking, housing and the property: ID cards, payslips, tax notices, statements, leases, purchase agreements, energy reports, company extracts, and other papers in the loan path.",
      },
      {
        kicker: "The spaces",
        title: "A broker workspace and a client portal.",
        text: "The professional follows the file. The client uploads papers on their side. Each account sees only its own documents.",
      },
      {
        kicker: "The use",
        title: "An API for tools already in place.",
        text: "The result is not only a screen. It can feed the loan path, an agency system, or a partner's software.",
      },
      {
        kicker: "Where it stands",
        title: "Open for testing, still being built.",
        text: "Access is encrypted, accounts are separated, and data is hosted in the European Union. I do not present the product as a certified service.",
      },
      {
        kicker: "The call",
        title: "Collaborators and financing partners.",
        text: "Brokers, agencies, software publishers, investors: if this file concerns you, let's write.",
      },
    ],
    blocks: [
      {
        title: "Who it is for",
        text: "Mortgage brokers, agencies building a file, and credit partners who want papers already read. The end client uploads documents through their portal.",
      },
      {
        title: "What it does today",
        text: "PDF and image upload, reading of the common papers in a French file, structured output, consistency checks, a broker workspace and a client portal. An API can connect an existing system.",
      },
      {
        title: "What I am looking for",
        text: "Product, domain or technical collaborators, and partners ready to finance the next step: reading reliability, file volume, and deployment with the first brokers.",
      },
    ],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };
