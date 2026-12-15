export const profile = {
  name: "Kevin Kouton",
  fullName: "Kouton Vignon Esmel Yann Kevin",
  role: "Data Scientist & Développeur Full-Stack",
  location: "Marcory, Abidjan, Côte d'Ivoire",
  email: "koutonesmel@gmail.com",
  phone: "+225 07 16 74 52 06",
  linkedin: "https://www.linkedin.com/in/vignon-esmel-kouton-5113a1284",
  github: "https://github.com/yann-Kouton",
  tagline: "De l'algorithme à l'interface, sans perte de signal.",
};

export const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Compétences", href: "#competences" },
  { label: "Parcours", href: "#parcours" },
  { label: "Projets", href: "#projets" },
  { label: "Blog", href: "/blog", isRoute: true },
];

export const hero = {
  eyebrow: "DATA SCIENCE & IA — ABIDJAN, CI",
  headline: ["J'entraîne des modèles.", "Je construis des produits."],
  sub: "Étudiant en Master Data Science & IA, je conçois des systèmes complets — du traitement de la donnée brute jusqu'à l'interface que l'utilisateur touche du doigt. Scoring, prédiction, automatisation : je transforme des problèmes flous en outils qui décident ou aide à la decision.",
  ctaPrimary: { label: "Voir mes projets", href: "#projets" },
  ctaSecondary: { label: "Me contacter", href: "#contact" },
};

export const about = {
  eyebrow: "À PROPOS",
  title: "Je pilote la donnée, pas seulement le code.",
  paragraphs: [
    "Je suis un junior Data Scientist & MLOps, avec un socle solide en économie statistique. Ce qui m'intéresse : concevoir des solutions d'automatisation intelligentes qui tiennent debout de bout en bout — de l'algorithme jusqu'à l'interface finale.",
    "Mon portfolio reflète cette approche full-stack de la data : j'analyse, je modélise, puis je livre un produit utilisable, pas un notebook qui reste sur mon disque. Certifié en gestion de projet (PMI®, LinkedIn Learning), j'aborde chaque projet avec autant de rigueur dans le pilotage que dans l'algorithmique.",
  ],
  facts: [
    { label: "Formation actuelle", value: "Master Data Science & IA" },
    { label: "Localisation", value: "Abidjan, Côte d'Ivoire" },
    { label: "Permis", value: "Catégorie AB" },
    { label: "Depuis", value: "2021 — Freelance Data & Full-Stack" },
  ],
};

export const skills = {
  eyebrow: "COMPÉTENCES",
  title: "Ma boîte à outils pensée pour livrer, pas pour collectionner.",
  groups: [
    {
      name: "Data Science & ML",
      items: ["Python", "pandas", "scikit-learn", "XGBoost", "PyTorch", "R (Shiny)", "Stata", "SHAP", "Grad-CAM"],
      accent: "gold",
    },
    {
      name: "Deep Learning, NLP & IA générative",
      items: ["MLP", "CNN (ResNet50, EfficientNet)", "CamemBERT", "RAG (BM25, dense, hybride)", "LangChain", "Mistral / OpenAI / NVIDIA", "Agents IA"],
      accent: "mint",
    },
    {
      name: "MLOps & déploiement",
      items: ["FastAPI", "Docker Compose", "CI (ruff, pytest)", "Prometheus", "Vercel", "Streamlit", "Git", "GitHub"],
      accent: "violet",
    },
    {
      name: "BI, bases de données & dev",
      items: ["Power BI", "Tableau", "SQL / SGBD", "Firestore", "Supabase", "React", "React Native", "JavaScript"],
      accent: "gold",
    },
    {
      name: "Gestion & outils",
      items: ["Gestion de projet (PMI®)", "LaTeX", "Dolibarr", "Meta Business Suite", "Canva", "WordPress", "Shopify"],
      accent: "mint",
    },
  ],
};

// Chronological path — most recent first. `kind` drives the color coding.
export const timeline = {
  eyebrow: "PARCOURS",
  title: "Formation et expérience, en parallèle.",
  items: [
    {
      date: "Juil. — Nov. 2026",
      kind: "experience",
      title: "CTO — Yamarché (à distance)",
      place: "Startup en relance",
      description:
        "Architecture et pilotage du MVP : courses du marché vivrier, livraison à domicile et menus planifiés par IA selon le budget. Application à trois espaces (client, vendeur, admin), équipe technique de 4 personnes encadrée.",
    },
    {
      date: "Juillet 2026",
      kind: "experience",
      title: "Stage d'immersion — Pharmacie Sainte Marie Majeure",
      place: "Agence Emploi Jeunes",
      description:
        "Découverte du fonctionnement d'une officine et développement de l'application STEM : suivi patients, statistiques, messagerie, 6 rôles d'accès, assistant IA et SMS de rappel.",
    },
    {
      date: "Fév. 2026 — Aujourd'hui",
      kind: "experience",
      title: "Développeur freelance — BAT & PREFAB",
      place: "Site web, ERP et agent IA",
      description:
        "Site web et ERP sur mesure déployé en local, avec un agent IA qui répond seul aux e-mails de l'entreprise ou assiste l'équipe.",
    },
    {
      date: "Nov. 2025 — Aujourd'hui",
      kind: "formation",
      title: "Master 2 Data Science",
      place: "Université Félix Houphouët-Boigny",
      description:
        "Modèles prédictifs (régression, classification), Deep Learning, statistiques avancées, administration SGBD, écosystème Big Data, NLP et IA générative.",
    },
    {
      date: "Nov. 2025",
      kind: "formation",
      title: "Certificat Gestion de projet (PMI®)",
      place: "LinkedIn Learning",
      description:
        "Méthodologies de suivi et de gestion de projet — pour piloter un projet data avec autant de rigueur que je le code.",
    },
    {
      date: "2021 — Aujourd'hui",
      kind: "experience",
      title: "Freelance — Data Science & Développement Full-Stack",
      place: "À mon compte",
      description:
        "Conception de modèles de Machine Learning et intégration via API, développement web, automatisation marketing (QR codes dynamiques, géolocalisation, landing pages) et UI/UX design.",
    },
    {
      date: "Sept. — Nov. 2024",
      kind: "experience",
      title: "Agent commercial débutant",
      place: "Credit Access SA",
      description:
        "Présentation de produits financiers et gestion de l'ouverture de comptes clients.",
    },
    {
      date: "2021 — 2024",
      kind: "formation",
      title: "Licence Économie Statistique",
      place: "Université Internationale des Sciences Appliquées et des Technologies",
      description:
        "Algèbre linéaire, calcul différentiel et probabilités, programmation structurée, analyse macro/microéconomique et traitement statistique de grandes bases de données.",
    },
    {
      date: "2020 — 2021",
      kind: "formation",
      title: "Baccalauréat Scientifique",
      place: "Lycée Moderne de Treichville",
      description: "",
    },
  ],
};

export const projects = {
  eyebrow: "RÉALISATIONS",
  title: "Des problèmes concrets, résolus jusqu'au bout.",
  items: [
    {
      name: "Yâmarché — MVP de la startup",
      tag: "CTO · Produit & architecture",
      matchScore: 97,
      description:
        "Première version (MVP) de la startup relancée : budgétisation des courses du marché vivrier, livraison à domicile sécurisée (QR code colis + code de confirmation), planification de menus par IA selon le budget. Application à trois espaces (client, vendeur, admin), pilotée avec une équipe technique de 4 personnes.",
      stack: ["React", "Firebase", "Cloudinary", "Gemini", "Mistral"],
      url: "https://www.yamarche.com",
    },
    {
      name: "Campus-IA UFHB",
      tag: "RAG & NLP",
      matchScore: 96,
      description:
        "Assistant conversationnel qui répond en français aux étudiants de l'UFHB à partir de 29 sources officielles, avec citations et refus explicite quand l'information manque. Comparaison BM25 / dense / hybride (RRF) ; intentions : TF-IDF + régression logistique (F1 macro 0,648) contre CamemBERT (0,604).",
      stack: ["Python", "RAG", "CamemBERT", "React"],
      url: "https://campus-ia-sophos-six.vercel.app/",
    },
    {
      name: "Scoring Satisfaction — Aviation",
      tag: "ML & déploiement",
      matchScore: 95,
      description:
        "Classifieur de satisfaction passager (Gradient Boosting) : AUC 0,991 et accuracy 95,3 % sur 103 900 passagers, seuil optimisé par l'indice de Youden. Déployé avec une API FastAPI et un tableau de bord React.",
      stack: ["scikit-learn", "FastAPI", "React", "Vercel"],
      url: "https://esmeloo.vercel.app/",
    },
    {
      name: "Industrialisation d'un modèle de churn",
      tag: "MLOps",
      matchScore: 93,
      description:
        "Pipeline reproductible avec porte qualité avant déploiement, API conteneurisée, monitoring du trafic et intégration continue (lint + tests automatisés).",
      stack: ["Docker Compose", "Prometheus", "pytest", "ruff", "CI"],
      url: "https://github.com/yann-Kouton/tp-devops-churn",
    },
    {
      name: "BAT & PREFAB — Site web, ERP & agent IA",
      tag: "Freelance · Livré",
      matchScore: 92,
      description:
        "Site web de l'entreprise et ERP sur mesure déployé en local : un ordinateur fait office de serveur, lancé par de simples scripts .bat. Un agent IA répond seul aux e-mails de l'entreprise ou assiste l'équipe dans ses réponses.",
      stack: ["Site web", "ERP sur mesure", "Déploiement local", "Agent IA"],
      url: "https://www.bat-prefab.com",
    },
    {
      name: "Peggy — agent IA de candidature",
      tag: "Agents IA",
      matchScore: 91,
      description:
        "Analyse l'écart entre une offre et un profil, rédige CV et lettre, calcule un score d'alignement des mots-clés en direct et propose les retouches en diff à relire. Simulation d'entretiens à l'écrit comme à l'oral ; n'invente jamais d'expérience.",
      stack: ["React", "Node", "LLM", "Export PDF / DOCX"],
      url: "https://peggy-ai-tech.vercel.app/",
    },
    {
      name: "Défi IA Pathfinder — équipe SOPHOS",
      tag: "Vision · En cours",
      matchScore: 90,
      description:
        "Chef d'équipe (4 membres) dans un défi inter-universités UFHB / Université Rennes 2 : segmentation d'images, rôles et planning, validation des soumissions, suivi des expériences sur GitHub et split de validation figé (4 500 / 500).",
      stack: ["Python", "Segmentation", "Deep Learning", "GitHub"],
    },
    {
      name: "Classification de fèves de cacao",
      tag: "Vision & ML",
      matchScore: 90,
      description:
        "Classification en 3 classes : caractéristiques couleur et texture, KNN / SVM / Random Forest / XGBoost en validation croisée 5×3, CNN sur GPU, explicabilité SHAP et Grad-CAM, application Streamlit.",
      stack: ["Python", "PyTorch", "XGBoost", "SHAP", "Streamlit"],
      url: "https://kouton-et-madouce.streamlit.app/",
    },
    {
      name: "Occupation des sols en Côte d'Ivoire",
      tag: "Deep Learning",
      matchScore: 89,
      description:
        "Six séries d'expériences sur un MLP (optimiseurs, régularisation, déséquilibre des classes), analyse des erreurs par SHAP et tableau de bord dont l'inférence s'exécute directement dans le navigateur.",
      stack: ["MLP", "SHAP", "React", "Vite"],
      url: "https://kouton-et-ouattara.vercel.app",
    },
    {
      name: "SainteMM",
      tag: "IA appliquée à la santé",
      matchScore: 88,
      description:
        "Application de suivi patients développée lors d'un stage en pharmacie : statistiques, messagerie, permissions signées, 6 rôles d'accès, assistant IA (posologies, recherche médicale) et SMS de rappel.",
      stack: ["React", "Firebase", "Mistral", "SMS"],
      url: "https://saintemm.vercel.app/dashboard",
    },
    {
      name: "RH Pro+",
      tag: "NLP & scoring vectoriel",
      matchScore: 87,
      description:
        "Moteur de matching CV / offre : parsing de fichiers PDF, score de compatibilité par proximité vectorielle et sélection dynamique du top-N des candidats les plus pertinents.",
      stack: ["Python", "Embeddings", "ATS"],
      url: "https://esmelo-rh-pro.hf.space/",
    },
    {
      name: "Compare CI",
      tag: "Scraping & données temps réel",
      matchScore: 86,
      description:
        "Agrégateur de prix : scraping de sites marchands ivoiriens, backend Python et application mobile pour comparer les prix instantanément et préserver le pouvoir d'achat.",
      stack: ["Scraping", "Python", "Expo", "Vercel"],
      url: "https://esmelo-comparateur-ci.hf.space/",
    },
    {
      name: "Économétrie Spatiale — Migrations et Instabilité",
      tag: "Modélisation économétrique",
      matchScore: 85,
      description:
        "Application Shiny présentant un modèle DSDM (Dynamic Spatial Durbin Model) : effets directs et indirects de la migration et du PIB sur l'instabilité sociale en Afrique subsaharienne, avec matrices de pondération spatiale (KNN, contiguïté, connectivité migratoire) et estimations GMM / MLE.",
      stack: ["R", "Shiny", "DSDM", "GMM", "MLE"],
      url: "https://esmel.shinyapps.io/econometrie/",
    },
    {
      name: "Estimation Immobilière",
      tag: "Machine Learning",
      matchScore: 84,
      description:
        "Modèle prédictif de prix immobilier à partir de la localisation, la surface et le nombre de pièces — du traitement des données brutes à l'optimisation du modèle.",
      stack: ["Python", "Régression", "Feature engineering"],
      url: "https://esmelo-immo.hf.space/",
    },
    {
      name: "EduShare",
      tag: "Full-stack & temps réel",
      matchScore: 83,
      description:
        "Plateforme collaborative académique de partage de ressources entre étudiants, avec chat en temps réel, notifications et interface responsive.",
      stack: ["Flask", "Supabase", "DaisyUI"],
      url: "https://esmelo-edushare.hf.space/",
    },
    {
      name: "Jeux de plateau — PWA",
      tag: "Jeu en ligne & PWA",
      matchScore: 82,
      description:
        "Hub de jeux de stratégie traditionnels (carreau chinois, awalé) jouables en local ou en ligne avec comptes, salons, chat texte et vocal en temps réel ; installable comme application.",
      stack: ["React", "Firebase", "PWA", "WebRTC"],
      url: "https://oh-my-es.vercel.app/",
    },
  ],
};

export const contact = {
  eyebrow: "CONTACT",
  title: "Un projet en tête ?",
  sub: "Que ce soit pour un modèle prédictif, un outil d'automatisation ou une application complète, je suis disponible pour en discuter.",
};

export const interests = [
  "Design & Création — UI/UX et web minimaliste (no-code)",
  "Automatisation — scripts personnels pour optimiser les tâches du quotidien",
  "Lecture — vulgarisation scientifique et biographies d'entrepreneurs de la tech",
    "Gaming — Jeux de battle royale multijoueurs, rôle play et jeux de stratégie en temps réel.",

];
