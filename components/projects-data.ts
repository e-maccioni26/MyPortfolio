export type CategorieProjet = "vitrine" | "landing" | "apps";

export interface Project {
  title: string;
  link: string;
  /** Nom court affiché sur les cartes (le `title` complet sert au SEO). */
  nom: string;
  /** Étiquette de nature du projet (« Site vitrine · React + Vite »). */
  type: string;
  /** Une phrase de résumé pour les cartes. */
  resume: string;
  /** Filtre de la page Projets. */
  categorie: CategorieProjet;
  thumbnail: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  features?: string[];
  githubLink?: string;
  demoLink?: string;
  /** Projet personnel. Absent = projet professionnel (le cas par défaut). */
  perso?: boolean;
  /** Développement en cours : affiche un badge « En cours » sur la carte. */
  enCours?: boolean;
}

export const projects: Project[] = [
  {
    title: "Landing Page destinée aux parents",
    link: "/projets/landing-page-parents",
    nom: "Landing page destinée aux parents",
    type: "Landing page",
    resume: "Une campagne dédiée aux parents de jeunes enfants.",
    categorie: "landing",
    thumbnail: "/images/projects/landing-page-enfant.png", 
    description: "Landing Page Parents",
    longDescription: "Cette landing page a été réalisée pour le Crédit Agricole d’Île-de-France, dans le cadre d'une campagne dédiée aux parents de jeunes enfants. L’objectif était de mettre en valeur les différentes offres bancaires proposées pour les enfants et adolescents, de manière claire, engageante et responsive. J’ai conçu cette page de bout en bout, en partant du maquettage sur Figma, jusqu’au développement complet en HTML, CSS, JavaScript et PHP. Un système de tracking avancé via Piano Analytics a également été mis en place pour analyser les performances de la page et en optimiser le contenu.",
    technologies: ["Html", "Css", "PHP", "Figma", "Javascript", "Piano Analytics"],
    features: [
      "Design responsive : Adaptation fluide de l’interface sur mobile, tablette et desktop.",
      "Optimisation du parcours utilisateur : Mise en avant des offres selon les tranches d’âge, avec une navigation intuitive.",
      "Tracking & statistiques : Intégration de Piano Analytics pour mesurer les clics, taux de rebond, et engagement utilisateur.",
      "Chargement rapide : Optimisation des performances pour une meilleure expérience utilisateur."
    ],
    demoLink: "https://www.credit-agricole.fr/ca-paris/particulier/campagnes/les-offres-pour-vos-enfants.html"
  },
  {
    title: "Landing page hivernale avec effet de neige",
    link: "/projets/landing-page-assurance",
    nom: "Landing page hivernale",
    type: "Landing page",
    resume: "Une campagne saisonnière pour les clients qui partent au ski.",
    categorie: "landing",
    thumbnail: "/images/projects/landing-page-hiver.png", 
    description: "Landing Page Hiver",
    longDescription: "Cette landing page a été développée pour accompagner une campagne saisonnière du Crédit Agricole d’Île-de-France destinée aux clients préparant un séjour à la montagne. L’objectif était de valoriser les services bancaires et assurances utiles pour les vacances d’hiver, tout en proposant une expérience utilisateur immersive et engageante.J’ai réalisé la conception de cette page de A à Z, en partant de maquettes Figma jusqu’à l’intégration HTML, CSS, JavaScript et PHP. Pour renforcer l’ambiance hivernale, j’ai également codé un effet de neige animé en JavaScript. Enfin, un système de tracking via Piano Analytics permet de mesurer les interactions des visiteurs et d’optimiser les performances de la page.",
    technologies: ["Html", "Css", "Bootstrap", "PHP", "Javascript", "Figma", "Piano Analytics"],
    features: [
      "Interface responsive : Affichage optimal sur mobile, tablette et desktop.",
      "Effet visuel immersif : Animation de neige en JavaScript pour renforcer le thème hivernal.",
      "Mise en avant des services bancaires : Offres dédiées aux séjours à la montagne (assurances, moyens de paiement, etc.).",
      "Suivi des performances : Tracking des clics, conversions et parcours utilisateur via Piano Analytics.",
      "Code optimisé : Temps de chargement réduit et bonne accessibilité."
    ],
    demoLink: "https://www.credit-agricole.fr/ca-paris/particulier/campagnes/vous-envisagez-un-sejour-a-la-montagne.html"
  },
  {
    title: "Projet interne – Plateforme de Web Stories",
    link: "/projets/web-stories",
    nom: "Plateforme de Web Stories",
    type: "Outil interne",
    resume: "Créer et diffuser des Web Stories en interne, sans solution tierce payante.",
    categorie: "apps",
    thumbnail: "/images/projects/webstories.png", 
    description: "Web-Stories",
    longDescription: "Ce projet a été réalisé dans le but de proposer une solution interne de création et de diffusion de Web Stories pour le Crédit Agricole d’Île-de-France. Il remplace une solution externe payante, permettant ainsi à l’entreprise de gagner en autonomie et en flexibilité, tout en réduisant les coûts.J’ai mis en place un WordPress auto-hébergé avec une base de données MySQL sur un serveur Apache, et j’ai intégré un plugin open-source de Google pour la création des stories. J’ai également conçu un thème personnalisé en PHP et Bootstrap pour l’affichage des stories, avec automatisation de la page d’accueil : chaque story est affichée dynamiquement avec son image, son titre, sa description et un bouton de redirection.",
    technologies: ["Wordpress", "PHP", "JavaScript", "Bootstrap", "MySQL", "Apache"],
    features: [
      "Création de stories via WordPress : Utilisation d’un plugin open-source pour générer facilement du contenu interactif.",
      "Thème personnalisé : Développement d’un thème WordPress sur-mesure pour afficher automatiquement les stories.",
      "Automatisation de la page d’accueil : Affichage dynamique des dernières stories avec image, titre, description et lien.",
      "Solution auto-hébergée : Mise en place d’un serveur Apache avec base de données MySQL pour héberger le projet.",
      "Optimisation des coûts : Remplacement d’un outil payant par une solution open-source gérée en interne."
    ],
    demoLink: "https://stories.ca-paris.fr/"
  },
  {
    title: "Automatisation de l’envoi de leads",
    link: "/projets/plateforme-leads",
    nom: "Automatisation de l’envoi de leads",
    type: "Outil interne",
    resume: "Un formulaire pour que les conseillers transmettent vite les besoins clients.",
    categorie: "apps",
    thumbnail: "/images/projects/plateforme-leads.png", 
    description: "Automatisation de l’envoi de leads",
    longDescription: "Ce formulaire a été conçu pour les conseillers du Crédit Agricole d’Île-de-France afin de leur permettre d’envoyer rapidement les besoins de leurs clients (Assurance, Épargne, Entrée en relation) via un outil simple, efficace et centralisé.Ce projet remplace l’envoi manuel d’emails par un formulaire web sécurisé, qui transmet automatiquement les informations vers l’outil SOLEAD et la plateforme IAV pour la prise de rendez-vous ou le rappel client. J’ai développé l’ensemble en HTML, CSS, JavaScript et PHP, en m’assurant que les données soient correctement formatées et analysées par un robot de lecture côté messagerie. Le système intègre également un code apporteur pour assurer la traçabilité des leads.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    features: [
      "Formulaire intelligent : Remplissage guidé avec champs conditionnels selon le besoin client.",
      "Envoi automatique d’emails formatés : Les données sont analysées par un robot chaque minute pour intégration dans un outil en interne.",
      "Distribution automatique des leads : Redirection des leads vers le bon service en fonction du sujet sélectionné.",
      "Traçabilité des envois : Génération automatique d’un code apporteur pour suivre l’origine des leads.",
      "Statistiques : Les performances (nombre de leads, typologie) sont visibles dans l'outil en interne grâce au tracking mis en place."
    ],
  },
  {
    title: "Générateur de GIF personnalisé",
    link: "/projets/generateur-gif",
    nom: "Générateur de GIF personnalisé",
    type: "Outil interne",
    resume: "Créer des GIF à partir d’images, pour un usage interne.",
    categorie: "apps",
    thumbnail: "/images/projects/generateur-gif.png", 
    description: "Générateur de GIF",
    longDescription: "Ce projet est un générateur de GIF personnalisé développé pour un usage interne au Crédit Agricole d’Île-de-France. Il permet à l’utilisateur de téléverser plusieurs images, de choisir les paramètres souhaités (taille, vitesse d’animation), puis de générer automatiquement un GIF animé. J’ai développé cet outil en PHP et JavaScript, avec une interface simple et efficace. La génération du GIF est réalisée côté serveur à l’aide de la bibliothèque GD, ce qui permet de créer des animations à partir d’images personnalisées directement depuis le navigateur. Cet outil s’inscrit dans une logique d’automatisation et de création de contenu digital interne.",
    technologies: ["HTML", "Bootstrap", "JavaScript", "PHP"],
    features: [
      "Téléversement d’images : L’utilisateur peut uploader plusieurs fichiers images depuis son appareil.",
      "Paramétrage du GIF : Choix de la taille (largeur/hauteur) et du délai entre chaque image.",
      "NFTs intégrés : Génération automatique de badges numériques en NFT selon les interactions des utilisateurs.",
      "Gamification de l’expérience : Les jeunes peuvent collectionner leurs badges, débloquer des offres, et les conserver dans leur portefeuille.",
      "Compatible tous supports : Design responsive pour une consultation sur mobile, tablette et desktop."
    ],
  },  
  {
    title: "Plateforme jeune avec intégration Web3 et NFTs",
    link: "/projets/globe-trotter",
    nom: "Globe Trotter Place, plateforme Web3 et NFT",
    type: "Plateforme",
    resume: "Une plateforme interactive pour les 18-30 ans du Crédit Agricole d’Île-de-France.",
    categorie: "apps",
    thumbnail: "/images/projects/globe-trotter-place.png", 
    description: "Globe Trotter Place",
    longDescription: "Globe-Trotter Place est une plateforme digitale interactive développée pour le Crédit Agricole d’Île-de-France, à destination des jeunes de 18 à 30 ans. Elle centralise des bons plans, conseils pratiques et offres bancaires pour accompagner les jeunes dans leurs projets de voyage, d’installation ou d’études à l’étranger.Dans le cadre de l’innovation et de la gamification de l’expérience client, j’ai intégré un système de NFTs offrant des badges numériques à collectionner selon les actions ou contenus consultés sur la plateforme. Ces NFTs sont mintés via une API connectée à la blockchain, et permettent aux jeunes utilisateurs de recevoir des récompenses digitales exclusives.Le site a été entièrement pensé pour une expérience fluide, mobile-first et responsive, avec une esthétique jeune et dynamique.",
    technologies: ["HTML", "TailwindCss", "JavaScript", "PHP", "API Blockchain (mint de NFTs)", "Wordpress"],
    features: [
      "Plateforme interactive : Interface dynamique avec animations, contenus ludiques et UX pensée pour les jeunes.",
      "Contenus dynamiques : Intégration de bons plans, offres, et articles régulièrement mis à jour.",
      "NFTs intégrés : Génération automatique de badges numériques en NFT selon les interactions des utilisateurs.",
      "Gamification de l’expérience : Les jeunes peuvent collectionner leurs badges, débloquer des offres, et les conserver dans leur portefeuille.",
      "Compatible tous supports : Design responsive pour une consultation sur mobile, tablette et desktop."
    ],
    demoLink: "https://globetrotterplace.ca-paris.fr/"
  },  
  {
    title: "Landing page EKO Pro",
    link: "/projets/landing-page-pro",
    nom: "Landing page EKO Pro",
    type: "Landing page",
    resume: "Présenter l’offre EKO Pro aux professionnels.",
    categorie: "landing",
    thumbnail: "/images/projects/landing-page-pro.png", 
    description: "Landing Page Eko-Pro",
    longDescription: "Cette landing page a été conçue pour présenter l’offre EKO Pro du Crédit Agricole d’Île-de-France, destinée aux professionnels à la recherche d’un compte bancaire simple et accessible.J’ai réalisé l’intégration complète de la page en HTML, CSS, JavaScript et PHP, en respectant la charte graphique du groupe. Une attention particulière a été portée à la clarté du parcours utilisateur et à la visibilité des informations clés.La page comprend également un formulaire de contact intégré, permettant aux professionnels intéressés de laisser leurs coordonnées. Les données du formulaire sont sécurisées et transmises automatiquement au service concerné via un système d’emailing configuré côté back-end.",
    technologies: ["HTML", "Css", "JavaScript", "PHP", "Bootstrap"],
    features: [
      "Page responsive : Design fluide et compatible mobile/tablette/desktop.",
      "Formulaire de contact intégré : Collecte des informations utilisateur avec validation des champs.",
      "Transmission automatisée : Envoi des données vers l’adresse dédiée du service professionnel.",
      "Structure optimisée pour la conversion : Mise en avant des avantages de l’offre EKO Pro avec call-to-actions visibles."
    ],
    demoLink: "https://www.credit-agricole.fr/ca-paris/professionnel/compte/gerer-son-argent/eko-pro0.html"
  },  
  {
    title: "Landing page PEA Jeunes",
    link: "/projets/pea-jeunes",
    nom: "Landing page PEA Jeunes",
    type: "Landing page",
    resume: "Promouvoir le PEA Jeunes du Crédit Agricole d’Île-de-France.",
    categorie: "landing",
    thumbnail: "/images/projects/pea-jeunes.png", 
    description: "PEA Jeunes",
    longDescription: "Cette landing page a été développée pour promouvoir le Plan d’Épargne en Actions (PEA) Jeunes proposé par le Crédit Agricole d’Île-de-France. Elle s’adresse aux jeunes majeurs souhaitant commencer à investir en bourse tout en bénéficiant d’un cadre fiscal avantageux.J’ai réalisé l’intégration complète de la page en HTML, CSS, JavaScript et PHP, à partir des maquettes fournies. L’objectif était de rendre la page claire, responsive et engageante, en facilitant la compréhension des bénéfices de l’offre.Cette page fait partie intégrante d’un dispositif digital visant à sensibiliser les jeunes à l’épargne et à l’investissement, avec un focus sur l’accessibilité et la pédagogie.",
    technologies: ["HTML", "Css", "JavaScript", "PHP", "Bootstrap"],
    features: [
      "Intégration responsive : Affichage fluide sur tous les supports (mobile, tablette, desktop).",
      "Mise en avant pédagogique : Présentation simplifiée des avantages du PEA Jeunes, pensée pour un public non initié.",
      "Call-to-actions visibles : Boutons d’accès rapide aux démarches et à l’ouverture de compte.",
      "Respect des standards CA : Conformité graphique et technique avec l’environnement digital du Crédit Agricole."
    ],
    demoLink: "https://www.credit-agricole.fr/ca-paris/particulier/epargne/bourse/plan-epargne-en-actions-jeunes.html"
  },  
  {
    title: "Site partenaires – Offres bancaires personnalisées",
    link: "/projets/landing-page-cse",
    nom: "Site partenaires, offres bancaires personnalisées",
    type: "Landing page CSE",
    resume: "Dispositif partenariats entreprises du Crédit Agricole d’Île-de-France.",
    categorie: "landing",
    thumbnail: "/images/projects/landing-page-cse.png", 
    description: "Landing Page CSE",
    longDescription: "Ce site a été développé pour le Crédit Agricole d’Île-de-France, dans le cadre d’un dispositif partenariats entreprises. Il s’adresse aux salariés d’entreprises partenaires en leur proposant des offres bancaires exclusives.À l’arrivée sur le site, une pop-up interactive demande à l’utilisateur s’il dispose d’un code entreprise. En fonction de sa réponse, le contenu de la page est adapté dynamiquement, notamment le titre principal qui se personnalise automatiquement pour offrir une expérience plus ciblée et engageante.J’ai développé l’ensemble du système en PHP, JavaScript, HTML et CSS, avec une gestion des conditions en front-end et un traitement serveur sécurisé.",
    technologies: ["HTML", "Css", "JavaScript", "PHP", "Bootstrap"],
    features: [
      "Pop-up d’entrée conditionnelle : Demande à l’utilisateur s’il a un code entreprise pour ajuster le parcours.",
      "Variabilisation du contenu : Modification dynamique du titre et des éléments de la page selon le profil (partenaire ou non).",
      "Expérience fluide : Aucun rechargement de page, tout se fait dynamiquement avec du JavaScript.",
      "Respect des standards CA : Conformité graphique et technique avec l’environnement digital du Crédit Agricole."
    ],
  },  
  {
    title: "SOC Threat Monitor — tableau de bord temps réel",
    link: "/projets/realtime-soc-dashboard",
    nom: "SOC Threat Monitor, tableau de bord temps réel",
    type: "Projet perso · Dashboard",
    resume: "Un tableau de bord temps réel pour analystes SOC, alimenté en continu par WebSocket.",
    categorie: "apps",
    thumbnail: "/images/projects/realtime-soc-dashboard.png",
    description: "Dashboard temps réel",
    perso: true,
    longDescription: "Tableau de bord temps réel destiné aux analystes SOC. Les alertes de sécurité arrivent en continu par WebSocket, chaque IP source peut être enrichie via l'API IPinfo (ville, pays, fournisseur) puis bannie ou ignorée. Toutes les personnes connectées voient les mêmes données et les mêmes décisions, sans rechargement. J'ai développé le front en React 19 et TypeScript avec Zustand pour l'état partagé, et le back en FastAPI. L'enjeu principal était la robustesse de la connexion temps réel : reconnexion automatique à délai croissant, récupération des alertes manquées, et gestion des pannes de la source de logs sans interrompre le flux.",
    technologies: ["React", "TypeScript", "Python", "FastAPI", "WebSocket", "Zustand", "TailwindCss"],
    features: [
      "Flux d'alertes en direct via WebSocket, avec animation d'arrivée selon la sévérité.",
      "Panneau d'investigation : géolocalisation et fournisseur de l'IP via IPinfo, les IP privées étant reconnues sans appel externe.",
      "Bannir une IP met à jour toutes ses alertes, y compris celles reçues ensuite ; ignorer ne concerne qu'une alerte.",
      "Mise en pause du flux : les alertes reçues pendant la pause sont conservées, comptées, puis affichées à la reprise.",
      "Reconnexion automatique à délai croissant (1 s à 30 s) avec rattrapage des alertes manquées.",
      "Pannes simulées de la source de logs affichées en toast, sans interrompre le flux.",
    ],
    githubLink: "https://github.com/e-maccioni26/realtime-soc-dashboard",
  },
  {
    title: "Facilo — CRM, devis et factures pour freelances",
    link: "/projets/facilo",
    nom: "Facilo, CRM, devis et factures pour freelances",
    type: "Projet perso · SaaS",
    resume: "Un SaaS de gestion pour freelances : clients, devis et factures.",
    categorie: "apps",
    thumbnail: "/images/projects/visuel-a-venir.png",
    description: "SaaS de gestion",
    perso: true,
    enCours: true,
    longDescription: "SaaS de gestion destiné aux freelances et aux TPE : un CRM léger, des devis et des factures, sans la lourdeur des suites comptables. Je le développe en Next.js 16 avec l'App Router, en TypeScript strict, sur Prisma 7 et PostgreSQL. Deux partis pris structurent le projet. Les montants sont stockés en centimes entiers et les taux de TVA en points de base, pour que l'arithmétique reste exacte de bout en bout et traverse la frontière Server/Client Component sans conversion. Et devis et factures partagent une même table, distingués par un champ de type, avec une contrainte en base qui rend les combinaisons statut/type impossibles à écrire.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "TailwindCss", "NextAuth", "Vitest"],
    features: [
      "CRM léger : clients, suivi des échanges et des documents associés.",
      "Devis et factures partageant une table unique, protégée par une contrainte CHECK en base.",
      "Génération des PDF côté serveur avec @react-pdf/renderer.",
      "Montants en centimes entiers et TVA en points de base : aucune erreur d'arrondi.",
      "Authentification par email et mot de passe, sessions JWT et mots de passe hachés via bcrypt.",
      "Trois niveaux de tests : unitaires, intégration sur base réelle, et parcours complets en Playwright.",
    ],
  },
  {
    title: "Foot5 Match — mise en relation pour le foot amateur",
    link: "/projets/foot5-match",
    nom: "Foot5 Match, mise en relation pour le foot amateur",
    type: "Projet perso · Application",
    resume: "Une application qui met en relation les joueurs de foot amateur.",
    categorie: "apps",
    thumbnail: "/images/projects/visuel-a-venir.png",
    description: "Application de matching",
    perso: true,
    enCours: true,
    longDescription: "Application de mise en relation pour le foot à 5 en Île-de-France : une équipe à qui il manque un joueur publie sa demande, l'application lui propose les profils les plus pertinents à proximité. Le projet est un monorepo TypeScript dont je développe l'API en Node.js avec Prisma, sur PostgreSQL et son extension géographique PostGIS pour les recherches par distance, Supabase assurant l'authentification et le stockage. Le moteur de matching combine quatre critères pondérés — poste, fiabilité, proximité et niveau — et chaque joueur porte un score de fiabilité qui évolue avec ses présences et ses désistements. Ces deux calculs sont écrits en TypeScript pur, hors base de données : ce sont les endroits où une régression silencieuse coûte le plus cher, ils doivent rester testables sans infrastructure.",
    technologies: ["TypeScript", "Node.js", "Prisma", "PostgreSQL", "PostGIS", "Supabase", "Vitest"],
    features: [
      "Moteur de matching pondéré : poste, fiabilité, proximité et niveau.",
      "Score de fiabilité par joueur, recalculé selon les présences et les désistements.",
      "Recherche géographique par distance grâce à PostGIS.",
      "Règles métier regroupées dans un fichier unique, importé aussi bien par le moteur que par les tests.",
      "Monorepo avec un paquet de contrats partagés entre l'API et le client.",
      "Authentification et stockage des fichiers délégués à Supabase.",
    ],
    githubLink: "https://github.com/e-maccioni26/foot_app",
  },
  {
    title: "Application mobile Pokémon",
    link: "/projets/react-native-app",
    nom: "Application mobile Pokémon",
    type: "Projet perso · App mobile",
    resume: "Une application mobile React Native alimentée par la PokéAPI.",
    categorie: "apps",
    perso: true,
    thumbnail: "/images/projects/react-native-pokemon.png", 
    description: "Application mobile Pokémon",
    longDescription: "Cette application mobile Pokémon App a été développée avec React Native, dans le cadre de mon apprentissage du développement mobile. Elle permet à l’utilisateur de parcourir les différents Pokémon, de les filtrer par type et d’accéder à leurs caractéristiques détaillées.Le but de ce projet était de mettre en pratique les notions clés de React Native, comme la gestion des états, les appels API, le routing, ainsi que la création d’une interface mobile fluide et responsive.L’application consomme une API publique Pokémon pour récupérer dynamiquement les données.",
    technologies: ["React Native", "JavaScript / JSX", "React Navigation", "Expo", "API REST (PokéAPI)"],
    features: [
      "Affichage des Pokémon : Liste dynamique des Pokémon via appel à l’API.",
      "Filtrage par type : Sélection d’un type (feu, eau, plante, etc.) pour filtrer la liste des Pokémon.",
      "Expérience fluide : Aucun rechargement de page, tout se fait dynamiquement avec du JavaScript.",
      "Chargement dynamique : Données mises à jour en temps réel via requêtes HTTP."
    ],
    githubLink: "https://github.com/e-maccioni26/Pokemon_app"
  },  
  {
    title: "Site Vitrine React | Vite pour une entreprise de rénovation d'intérieure sur Paris",
    link: "/projets/thierry-zitoun",
    nom: "Rénovation d’intérieur à Paris",
    type: "Site vitrine · React + Vite",
    resume: "Mettre en valeur l’expertise de Thierry Zitoun en rénovation de prestige.",
    categorie: "vitrine",
    thumbnail: "/images/projects/site_vitrine_thierry_zitoun.png",
    description: "Site Vitrine | React + Vite",
    longDescription: "Développé avec ReactJS et Vite, ce site vitrine a été conçu pour mettre en valeur l'expertise de Thierry Zitoun dans la rénovation d'intérieurs de prestige à Paris. L'objectif était de créer une plateforme digitale à l'image de ses services haut de gamme, fluide et sans compromis sur la qualité. L'interface, entièrement stylisée avec TailwindCSS, offre une navigation épurée qui valorise les galeries de réalisations (appartements haussmanniens, lofts, etc.) et les témoignages clients. L'expérience utilisateur est pensée pour faciliter la prise de contact avec un formulaire de devis dynamique, le tout avec des performances de chargement ultra-rapides.",
    technologies: ["ReactJS", "Vite", "TailwindCSS"],
    features: [
      "Design moderne et responsive : Interface épurée et adaptée à tous les écrans (mobile, tablette, desktop).",
      "Performances optimisées : Vitesse de chargement ultra-rapide et fluidité de navigation garanties par Vite et ReactJS.",
      "Mise en valeur visuelle : Sections dédiées aux réalisations avant/après et à la présentation détaillée des services de rénovation.",
      "Formulaire de devis intégré : Parcours utilisateur simplifié pour encourager la prise de contact et la génération de leads qualifiés."
    ],
    demoLink: "https://www.thierryzitoun.fr/"
  },
  {
    title: "Site headless Wordpress | NextJS pour un psychanalyste et psychothérapeute à Bordeaux",
    link: "/projets/psychanaliste-bordeaux",
    nom: "Psychanalyste à Bordeaux",
    type: "Headless WordPress · Next.js",
    resume: "Back-office WordPress pour le client, front Next.js rapide.",
    categorie: "vitrine",
    thumbnail: "/images/projects/mission-freelance-psychanalyste.png", 
    description: "Site Headless Wordpress | NextJS",
    longDescription: "J’ai réalisé un site vitrine moderne en adoptant une architecture headless. Le back-office repose sur WordPress, permettant au client de gérer ses contenus facilement et en autonomie, tandis que le front-end a été développé en Next.js et React afin d’assurer rapidité, fluidité et optimisation SEO. Le design a été pensé pour offrir une expérience utilisateur claire, responsive et adaptée à tous les supports. Le projet intègre les bonnes pratiques d’optimisation et de référencement, avec notamment la mise en place d’un sitemap et l’indexation des pages clés via Google Search Console.",
    technologies: ["Wordpress", "ReactJS", "NextJS", "Vercel", "TailwindCSS"],
    features: [
      "Architecture headless : WordPress utilisé uniquement comme CMS pour la gestion des contenus et Next.js/React pour l’affichage.",
      "Interface d’administration simple : le client peut modifier textes, images et articles depuis WordPress sans toucher au code.",
      "Frontend optimisé : rendu rapide, responsive et adapté aux mobiles, tablettes et ordinateurs.",
      "SEO-friendly : optimisation des balises, sitemap XML, indexation via Google Search Console.",
      "Séparation contenu / design : meilleure évolutivité et flexibilité pour les futures mises à jour.",
    ],
    demoLink: "https://hervemaccioni.fr"
  },  
  {
    title: "Site Vitrine React | Vite pour un ostéopathe à Pantin",
    link: "/projets/osteopathe",
    nom: "Ostéopathe à Pantin",
    type: "Site vitrine · React + Vite",
    resume: "Une présence en ligne moderne pour un cabinet d’ostéopathie.",
    categorie: "vitrine",
    thumbnail: "/images/projects/mission-freelance-osteopathe.png", 
    description: "Site Vitrine | React + Vite",
    longDescription: "J’ai conçu et développé un site internet sur-mesure pour un ostéopathe basé à Pantin. L'objectif était de créer une présence numérique moderne, fluide et rassurante pour les patients. J'ai opté pour la stack technique ReactJS couplée à Vite pour garantir des performances de chargement instantanées. L'interface, stylisée avec TailwindCSS, assure une lecture optimale sur mobile et desktop. Le site intègre également les liens vers la prise de rendez-vous en ligne et est hébergé sur Vercel pour une disponibilité maximale.",
    technologies: ["ReactJS", "Vite", "TailwindCSS", "Vercel", "JavaScript"],
    features: [
      "Performance optimale : Utilisation de Vite pour un build ultra-léger et un temps de chargement quasi-instantané.",
      "Design Responsive & UX : Interface soignée avec TailwindCSS, pensée pour faciliter l'accès aux informations (adresse, tarifs, urgences).",
      "Architecture SPA : Navigation fluide sans rechargement de page grâce à React Router.",
      "Intégration externe : Boutons d'appel à l'action clairs redirigeant vers la prise de rendez-vous (Doctolib).",
      "Déploiement CI/CD : Hébergement automatisé et sécurisé via Vercel.",
    ],
    demoLink: "https://aaronzitoun-osteopathe.fr"
  },
    {
    title: "Site Vitrine | Conciergerie de luxe - FASTER CLUB",
    link: "/projets/conciergerie-luxe",
    nom: "Faster Club, conciergerie de luxe",
    type: "Site vitrine · React + Vite",
    resume: "Un site sur mesure pour une conciergerie automobile haut de gamme à Paris.",
    categorie: "vitrine",
    thumbnail: "/images/projects/faster-club.png", 
    description: "Site Vitrine | React + Vite",
    longDescription: "J’ai conçu et développé un site internet sur-mesure pour une conciergerie de luxe basé sur Paris. L'objectif était de créer une présence numérique moderne, fluide et rassurante pour les clients. J'ai opté pour la stack technique ReactJS couplée à Vite pour garantir des performances de chargement instantanées. L'interface, stylisée avec TailwindCSS, assure une lecture optimale sur mobile et desktop. Le site intègre également un formulaire de contact dont mon client recevra la notification directement sur sa boite mail.",
    technologies: ["ReactJS", "Vite", "TailwindCSS", "Vercel", "JavaScript"],
    features: [
      "Performance optimale : Utilisation de Vite pour un build ultra-léger et un temps de chargement quasi-instantané.",
      "Design Responsive & UX : Interface soignée avec TailwindCSS, pensée pour faciliter l'accès aux informations (adresse, tarifs, urgences).",
      "Architecture SPA : Navigation fluide sans rechargement de page grâce à React Router.",
      "Intégration d'un formulaire de contact : Formulaire de contact directement sur la page.",
      "Déploiement CI/CD : Hébergement automatisé et sécurisé via Vercel.",
    ],
    demoLink: "https://www.fasterclub.fr/"
  },
  {
    title: "EMD DESTOCK — application de commande pour professionnels",
    link: "/projets/emd-destock",
    nom: "EMD Destock",
    type: "App iOS + back-office",
    resume: "Une app iOS pour les clients pros et un back-office PWA, sur une même base Supabase.",
    categorie: "apps",
    thumbnail: "/images/projects/emd-destock.png",
    description: "App iOS + back-office",
    enCours: true,
    longDescription: "EMD DESTOCK est un fournisseur de parfums et de cosmétiques qui vend à des magasins et points de vente. Je développe pour lui deux applications qui partagent une même base Supabase : une app iOS en Expo et React Native où les clients professionnels consultent le catalogue et passent commande, et un back-office en Next.js, installable en PWA, où l'équipe gère commandes, produits, stocks, clients et encarts d'accueil. Il n'y a pas de paiement en ligne : une commande est une demande transmise au fournisseur. L'essentiel des règles métier vit côté base : la commande passe par une fonction SQL atomique qui verrouille les lignes, vérifie et décrémente le stock, donc deux clients qui visent le dernier exemplaire ne peuvent pas tous deux l'obtenir. Le projet avance par lots, chacun validé avec le client avant le suivant.",
    technologies: ["React Native", "Expo", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "TailwindCss"],
  },
  {
    title: "CMS Pro BPME, back-office éditorial sur mesure",
    link: "/projets/cms-pro-bpme",
    nom: "CMS Pro BPME",
    type: "Back-office éditorial",
    resume: "Un back-office éditorial sur mesure pour le site Pro BPME du Crédit Agricole d’Île-de-France.",
    categorie: "apps",
    // Maquette validée du tableau de bord : remplacer par une capture de l'application une fois la recette faite.
    thumbnail: "/images/projects/cms-pro-bpme.png",
    description: "Back-office éditorial (CMS) sur mesure",
    enCours: true,
    longDescription: "Je développe pour le Crédit Agricole d’Île-de-France le back-office éditorial du site Pro BPME. L’équipe du client y crée, organise et publie ses pages et ses articles sans passer par un CMS du marché. Tout le back-office est développé sur mesure, de la connexion à la publication. Le projet avance par journées de travail, chacune validée par ses tests avant de passer à la suivante. Les comptes et les droits, l’éditeur de pages par composants et la publication sont en place. Restent notamment la médiathèque, les paramètres SEO, la navigation et l’historique des versions.",
    // Volontairement vide : la stack technique du client reste confidentielle (SI du Crédit Agricole).
    technologies: [],
    features: [
      "Comptes et droits : connexion sécurisée, déconnexion après une heure d’inactivité, verrouillage du compte après des échecs répétés, deux rôles.",
      "Demande d’accès : un collaborateur demande un compte, un administrateur le valide ou le refuse.",
      "Éditeur par composants : douze types de blocs à empiler et réordonner par glisser-déposer, sur sept modèles de pages.",
      "Enregistrement automatique : le brouillon est sauvegardé pendant la saisie, avec des versions manuelles.",
      "Publication : mise en ligne, retrait et redirections, avec un aperçu avant publication.",
      "Journal : activité des utilisateurs et erreurs, y compris celles qui surviennent dans le navigateur.",
    ],
  },
]