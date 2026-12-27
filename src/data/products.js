// Yardage and Brigades. Every sentence comes from this repo or from a public page:
// - Yardage: yardage.io, yardage.io/club/ and yardage.io/a-propos/, read on 27 December 2026;
// - Brigades: the former portfolio texts and the captures of its demo (brigades.io was unreachable that day).
// `view` picks what the sticky screen shows during a step: `media` is one of the product's screens,
// `zoom` the scale and `at` the point it zooms on (percentages of the screen).

export const products = [
  {
    id: 'yardage',
    name: 'Yardage',
    logo: { src: '/assets/logos/yardage.svg', width: 708, height: 182 },
    pitch: { fr: 'Tout un golf, sur une seule carte.', en: 'A whole golf club, on one map.' },
    text: {
      fr: 'Un logiciel de gestion de golf construit autour de la carte du parcours : la direction, le club-house et l’équipe terrain sur une même carte, avec un espace pour chaque club.',
      en: 'Golf management software built around the map of the course: management, the clubhouse and the course team on one map, with a space for each club.',
    },
    role: {
      fr: 'Cofondé avec Rodolphe, qui conçoit et développe le logiciel. J’apporte le golf, le produit et la relation avec les clubs, et je code aussi depuis 2024.',
      en: 'Co-founded with Rodolphe, who designs and develops the software. I bring the golf, the product and the relationship with the clubs, and I have been coding too since 2024.',
    },
    links: [
      { fr: 'Voir le site', en: 'Visit the site', href: { fr: 'https://yardage.io/', en: 'https://yardage.io/en/' } },
      { fr: 'Ouvrir l’app (connexion)', en: 'Open the app (sign-in)', href: { fr: 'https://auth.yardage.io/', en: 'https://auth.yardage.io/' } },
    ],
    media: {
      studio: {
        src: '/assets/yardage-studio.webp', width: 1200, height: 750,
        alt: { fr: 'Studio de Yardage : un parcours dessiné sur sa carte', en: 'Yardage Studio: a course drawn on its map' },
        caption: { fr: 'Le Studio de Yardage. Fond : © IGN – Géoplateforme', en: 'Yardage Studio. Background: © IGN – Géoplateforme' },
      },
      flyover: {
        video: { fr: '/assets/hero/yardage-fr.mp4', en: '/assets/hero/yardage-en.mp4' },
        poster: { fr: '/assets/hero/yardage-fr.webp', en: '/assets/hero/yardage-en.webp' }, width: 1280, height: 800,
        alt: { fr: 'Accueil de yardage.io : survol 3D d’un parcours', en: 'yardage.io home page: 3D flyover of a course' },
        caption: { fr: 'Survol réalisé avec le moteur interne de Yardage', en: 'Flyover made with Yardage’s in-house engine' },
      },
    },
    steps: [
      {
        title: { fr: 'Conception', en: 'Design' },
        text: {
          fr: 'Tout part du parcours. Chaque trou, chaque green, chaque bâtiment est sur la carte, et toute l’équipe du club travaille dessus.',
          en: 'Everything starts from the course. Every hole, every green, every building is on the map, and the whole club team works on it.',
        },
        view: { media: 'studio', zoom: 1.75, at: [88, 42] },
      },
      {
        title: { fr: 'Produit', en: 'Product' },
        text: {
          fr: 'Le greenkeeping est disponible : tâches, bons de travail, traitements et registre phytosanitaire. Treize autres modules sont en développement, des heures de départ à la caisse.',
          en: 'Greenkeeping is available: tasks, work orders, treatments and the plant protection register. Thirteen more modules are in development, from tee times to the point of sale.',
        },
        view: { media: 'studio', zoom: 1, at: [50, 50] },
      },
      {
        title: { fr: 'Technique', en: 'Engineering' },
        text: {
          fr: 'Une carte bâtie sur le LiDAR HD et les photos aériennes de l’IGN, un moteur 3D maison, et sur tablette un travail de terrain qui continue sans réseau.',
          en: 'A map built on LiDAR HD data and aerial photographs from IGN, the French mapping agency, an in-house 3D engine, and field work that carries on offline on a tablet.',
        },
        view: { media: 'flyover', zoom: 1, at: [50, 50] },
      },
      {
        title: { fr: 'Résultat', en: 'Result' },
        text: {
          fr: 'Le premier tracé du parcours arrive publié dans l’espace du club ; chaque modification suivante arrive en brouillon, que le club relit et publie.',
          en: 'The first drawing of the course arrives published in the club’s space; every later change arrives as a draft the club reviews and publishes.',
        },
        todo: { fr: 'ce que Yardage a changé pour un club', en: 'what Yardage changed for a club' },
        view: { media: 'studio', zoom: 1.9, at: [100, 92] },
      },
    ],
  },
  {
    id: 'brigades',
    name: 'Brigades',
    logo: { src: '/assets/logos/brigades.svg', width: 526, height: 120 },
    pitch: { fr: 'La salle, la cuisine et le bureau, dans un seul outil.', en: 'Dining room, kitchen and back office, in one tool.' },
    text: {
      fr: 'Un logiciel pour les restaurants : prise de commande, fiches techniques, stock, achats, HACCP et un assistant IA, sur ordinateur, tablette et téléphone.',
      en: 'Software for restaurants: order taking, recipe costing, stock, purchasing, HACCP and an AI assistant, on desktop, tablet and phone.',
    },
    role: {
      fr: 'Je conçois et développe Brigades seul, du produit au code.',
      en: 'I build Brigades on my own, from product to code.',
    },
    links: [
      { fr: 'Voir le site', en: 'Visit the site', href: { fr: 'https://www.brigades.io/', en: 'https://www.brigades.io/en' } },
      { fr: 'Ouvrir l’app (connexion)', en: 'Open the app (sign-in)', href: { fr: 'https://app.brigades.io/', en: 'https://app.brigades.io/' } },
    ],
    media: {
      recipe: {
        src: '/assets/brigades-recipe.webp', width: 1440, height: 900,
        alt: { fr: 'Fiche technique d’un plat, avec coût, food cost et marge', en: 'Recipe card of a dish with cost, food cost and margin' },
        caption: { fr: 'Écran de la démo, données d’exemple', en: 'Screen from the demo, sample data, in French' },
      },
      phone: {
        src: '/assets/brigades-recipe-phone.webp', width: 750, height: 1204, portrait: true,
        alt: { fr: 'La même fiche technique sur un téléphone', en: 'The same recipe card on a phone' },
        caption: { fr: 'La même fiche sur téléphone, données d’exemple', en: 'The same card on a phone, sample data, in French' },
      },
    },
    steps: [
      {
        title: { fr: 'Conception', en: 'Design' },
        text: {
          fr: 'Un restaurant tient en trois lieux : la salle, la cuisine, le bureau. L’outil les réunit, et chacun y retrouve son travail.',
          en: 'A restaurant runs in three places: the dining room, the kitchen, the office. The tool brings them together, and everyone finds their own work in it.',
        },
        view: { media: 'recipe', zoom: 1.9, at: [0, 45] },
      },
      {
        title: { fr: 'Produit', en: 'Product' },
        text: {
          fr: 'De la fiche technique au stock : les ingrédients, les quantités, les pertes et le coût de chaque plat au même endroit que les achats et l’HACCP.',
          en: 'From the recipe card to the stock: the ingredients, quantities, waste and cost of each dish, in the same place as purchasing and HACCP.',
        },
        view: { media: 'recipe', zoom: 1.8, at: [32, 88] },
      },
      {
        title: { fr: 'Technique', en: 'Engineering' },
        text: {
          fr: 'Une application web (Next.js) qui s’adapte à l’ordinateur, à la tablette et au téléphone, avec un assistant IA intégré.',
          en: 'A web app (Next.js) that adapts to desktop, tablet and phone, with a built-in AI assistant.',
        },
        view: { media: 'phone', zoom: 1, at: [50, 50] },
      },
      {
        title: { fr: 'Résultat', en: 'Result' },
        text: {
          fr: 'Le coût, la marge et le food cost d’un plat se lisent d’un coup d’œil, face à l’objectif.',
          en: 'The cost, margin and food cost of a dish can be read at a glance, against the target.',
        },
        todo: { fr: 'ce que Brigades a changé pour un restaurant', en: 'what Brigades changed for a restaurant' },
        view: { media: 'recipe', zoom: 1.7, at: [62, 32] },
      },
    ],
  },
];
