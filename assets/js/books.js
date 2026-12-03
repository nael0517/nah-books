const BOOKS = [
  {
    slug: "acrobat-reference",
    title: "Guide de référence Adobe Acrobat",
    category: "Bureautique & Outils",
    price: 5000,
    checkoutUrl: "#",
    description: "Apprenez à créer, modifier, fusionner, annoter, sécuriser et exporter des documents PDF efficacement avec Adobe Acrobat au quotidien."
  },
  {
    slug: "apprendre-comprendre-trading",
    title: "Apprendre et comprendre le trading",
    category: "Finances & Trading",
    price: 10000,
    checkoutUrl: "#",
    description: "Découvrez les bases des marchés financiers, la lecture des graphiques, les notions de tendance, la gestion du risque et les pièges fréquents à éviter."
  },
  {
    slug: "ba-ba-affiliation",
    title: "Le B.A.-BA de l'affiliation",
    category: "Business, Freelance & Entrepreneuriat",
    price: 5000,
    checkoutUrl: "#",
    description: "Comprenez le fonctionnement du marketing d'affiliation, le choix des offres pertinentes, la création de contenus orientés conversion et le suivi des résultats."
  },
  {
    slug: "base-de-donnees-relationnelle",
    title: "Bases de données relationnelles",
    category: "Informatique & Programmation",
    price: 10000,
    checkoutUrl: "#",
    description: "Maîtrisez la modélisation relationnelle, les clés primaires et étrangères, la normalisation des tables et les requêtes essentielles pour structurer vos données."
  },
  {
    slug: "cours-entrepreneuriat",
    title: "Cours d'entrepreneuriat",
    category: "Business, Freelance & Entrepreneuriat",
    price: 5000,
    checkoutUrl: "#",
    description: "Explorez les fondements de l'esprit d'entreprendre : identifier une opportunité, valider une offre, structurer un modèle économique et piloter un projet."
  },
  {
    slug: "cours-excel",
    title: "Maîtriser Microsoft Excel",
    category: "Bureautique & Outils",
    price: 10000,
    checkoutUrl: "#",
    description: "Développez votre efficacité sur tableur : mise en forme, formules et fonctions clés, tri et filtrage, graphiques et tableaux dynamiques pour vos suivis."
  },
  {
    slug: "cours-poo-java-resume",
    title: "Programmation Orientée Objet en Java (Résumé)",
    category: "Informatique & Programmation",
    price: 10000,
    checkoutUrl: "#",
    description: "Synthèse claire de la programmation orientée objet avec Java : classes, objets, encapsulation, héritage, polymorphisme et bonnes pratiques de conception."
  },
  {
    slug: "cours-python",
    title: "Cours complet de Python",
    category: "Informatique & Programmation",
    price: 10000,
    checkoutUrl: "#",
    description: "Parcours progressif pour apprendre Python : variables, conditions, boucles, fonctions, structures de données et scripts pratiques pour automatiser vos tâches."
  },
  {
    slug: "cours-securite-informatique",
    title: "Cours de sécurité informatique",
    category: "Informatique & Programmation",
    price: 15000,
    checkoutUrl: "#",
    description: "Identifiez les menaces numériques courantes, les principes de confidentialité et d'intégrité, l'hygiène des mots de passe et les mesures de protection essentielles."
  },
  {
    slug: "creation-entreprise-entrepreneuriat",
    title: "Création d'entreprise et entrepreneuriat",
    category: "Business, Freelance & Entrepreneuriat",
    price: 5000,
    checkoutUrl: "#",
    description: "Guide pratique pour passer de l'idée au lancement : étude du marché, définition de l'offre, organisation administrative et premières actions commerciales."
  },
  {
    slug: "dessin-technique-lecture-plan",
    title: "Dessin technique et lecture de plan",
    category: "Métiers Pratiques & Création",
    price: 5000,
    checkoutUrl: "#",
    description: "Apprenez à lire et interpréter des plans techniques, symboles, cotations, coupes et vues pour comprendre un ouvrage ou un schéma d'exécution."
  },
  {
    slug: "devenez-freelancer",
    title: "Devenez Freelancer",
    category: "Business, Freelance & Entrepreneuriat",
    price: 10000,
    checkoutUrl: "#",
    description: "Les étapes clés pour démarrer en freelance : positionner ses compétences, fixer ses tarifs, prospecter ses premiers clients et gérer ses missions avec sérieux."
  },
  {
    slug: "education-financiere",
    title: "Éducation financière",
    category: "Finances & Trading",
    price: 5000,
    checkoutUrl: "#",
    description: "Acquérez les réflexes essentiels de gestion personnelle : budget, épargne de précaution, maîtrise des dépenses, dettes et planification financière durable."
  },
  {
    slug: "formation-agriculture-biologique",
    title: "Formation en agriculture biologique",
    category: "Métiers Pratiques & Agrobusiness",
    price: 10000,
    checkoutUrl: "#",
    description: "Découvrez les principes de l'agriculture biologique : fertilité des sols, compostage, rotation des cultures et gestion naturelle des bioagresseurs."
  },
  {
    slug: "formation-montage-video",
    title: "Formation montage vidéo",
    category: "Métiers Pratiques & Création",
    price: 5000,
    checkoutUrl: "#",
    description: "Structurez et montez des vidéos percutantes : découpage, rythme, transitions, titrage, équilibrage audio et export adapté aux plateformes."
  },
  {
    slug: "formation-word",
    title: "Formation complète Microsoft Word",
    category: "Bureautique & Outils",
    price: 10000,
    checkoutUrl: "#",
    description: "Rédigez et mettez en page des documents professionnels sur Word : styles, titres, tableaux, sommaires automatiques, en-têtes et export propre."
  },
  {
    slug: "guide-artisanat",
    title: "Guide de l'artisanat",
    category: "Métiers Pratiques & Création",
    price: 5000,
    checkoutUrl: "#",
    description: "Un repère pratique pour valoriser un savoir-faire artisanal : organisation de l'atelier, choix des matières, qualité d'exécution et mise en valeur des créations."
  },
  {
    slug: "guide-freelance-abc-portage",
    title: "Guide du Freelance (ABC Portage)",
    category: "Business, Freelance & Entrepreneuriat",
    price: 10000,
    checkoutUrl: "#",
    description: "Comprenez le fonctionnement du portage salarial pour les indépendants : accompagnement administratif, facturation, cadre de mission et autonomie opérationnelle."
  },
  {
    slug: "guide-microsoft-word-intermediaire",
    title: "Guide Microsoft Word niveau intermédiaire",
    category: "Bureautique & Outils",
    price: 5000,
    checkoutUrl: "#",
    description: "Allez plus loin sur Word avec les sections, sauts de page avancés, modèles réutilisables, révision de documents et mise en page de rapports longs."
  },
  {
    slug: "guide-pratique-anglais-professionnel",
    title: "Guide pratique d'anglais professionnel",
    category: "Emploi, Langues & Soft Skills",
    price: 5000,
    checkoutUrl: "#",
    description: "Expressions utiles et situations concrètes en anglais au travail : présentation, emails professionnels, réunions, échanges clients et entretien."
  },
  {
    slug: "guide-pratique-francais-professionnel",
    title: "Guide pratique de français professionnel",
    category: "Emploi, Langues & Soft Skills",
    price: 5000,
    checkoutUrl: "#",
    description: "Améliorez votre expression écrite et orale en contexte professionnel : clarté du propos, courriers, comptes rendus, orthographe et ton adapté."
  },
  {
    slug: "informatique-generale",
    title: "Informatique générale",
    category: "Informatique & Programmation",
    price: 10000,
    checkoutUrl: "#",
    description: "Les fondamentaux de l'informatique : matériel, système d'exploitation, gestion des fichiers, réseaux de base et bonnes pratiques d'utilisation quotidienne."
  },
  {
    slug: "livre-de-recettes",
    title: "Livre de recettes",
    category: "Métiers Pratiques & Création",
    price: 5000,
    checkoutUrl: "#",
    description: "Recueil pratique de recettes expliquées étape par étape avec ingrédients, proportions et conseils de préparation pour cuisiner facilement au quotidien."
  },
  {
    slug: "manuel-elevage-petits-betails",
    title: "Manuel d'élevage de petits bétails",
    category: "Métiers Pratiques & Agrobusiness",
    price: 5000,
    checkoutUrl: "#",
    description: "Guide pratique sur l'élevage de petits bétails : aménagement des abris, alimentation, hygiène préventive, suivi sanitaire et gestion quotidienne du cheptel."
  },
  {
    slug: "programmation-delphi",
    title: "Programmation avec Delphi",
    category: "Informatique & Programmation",
    price: 10000,
    checkoutUrl: "#",
    description: "Prenez en main l'environnement Delphi et le langage Pascal objet pour concevoir des interfaces graphiques et des applications structurées."
  },
  {
    slug: "psychologie-sociale-relations-autrui",
    title: "Psychologie sociale et relations à autrui",
    category: "Emploi, Langues & Soft Skills",
    price: 5000,
    checkoutUrl: "#",
    description: "Mieux comprendre les dynamiques de groupe, la perception sociale, la coopération et la communication interpersonnelle au travail comme au quotidien."
  },
  {
    slug: "techniques-prise-de-parole",
    title: "Techniques de prise de parole",
    category: "Emploi, Langues & Soft Skills",
    price: 10000,
    checkoutUrl: "#",
    description: "Gagnez en assurance à l'oral : structurer votre message, maîtriser votre voix et votre posture, gérer le trac et capter l'attention de votre auditoire."
  },
  {
    slug: "techniques-recherche-emploi",
    title: "Techniques de recherche d'emploi",
    category: "Emploi, Langues & Soft Skills",
    price: 5000,
    checkoutUrl: "#",
    description: "Méthode concrète pour décrocher des opportunités : cibler les postes, soigner son CV et sa candidature, organiser son suivi et préparer ses entretiens."
  }
];

window.BOOKS = BOOKS;