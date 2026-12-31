// Yardage and Brigades. Every sentence comes from this repo or from a public page:
// - Yardage: yardage.io, yardage.io/club/ and yardage.io/a-propos/, read on 29 December 2026;
// - Brigades: the former portfolio texts and the captures of its demo.
// `large`: the big screens, on the home page and on the Apps page (`full`); `wide`: they go beyond the text.
// `views`: the two screens of a point; the home page shows the first one, or none under wide screens. Screens: views.js.

export const products = [
  {
    id: 'yardage',
    name: 'Yardage',
    logo: { src: '/assets/logos/yardage.svg', width: 708, height: 182 },
    pitch: { fr: 'Tout un golf, sur une seule carte.', en: 'A whole golf club, on one map.' },
    text: {
      fr: 'Une solution de gestion de golf construite autour de la carte du parcours : la direction, le club-house et l’équipe terrain sur une même carte, avec un espace pour chaque club.',
      en: 'A golf management solution built around the map of the course: management, the clubhouse and the course team on one map, with a space for each club.',
    },
    role: {
      fr: 'Cofondé avec Rodolphe, qui conçoit et développe le logiciel. J’apporte le golf, le produit et la relation avec les clubs, et je code aussi depuis 2024.',
      en: 'Co-founded with Rodolphe, who designs and develops the software. I bring the golf, the product and the relationship with the clubs, and I have been coding too since 2024.',
    },
    links: [
      { fr: 'Voir le site', en: 'Visit the site', href: { fr: 'https://yardage.io/', en: 'https://yardage.io/en/' } },
      { fr: 'Ouvrir l’app (connexion)', en: 'Open the app (sign-in)', href: { fr: 'https://auth.yardage.io/', en: 'https://auth.yardage.io/' } },
    ],
    credit: { fr: 'Vrais écrans, golf de démonstration inventé. Fond : © IGN – Géoplateforme', en: 'Real screens, made-up demo golf club. Background: © IGN – Géoplateforme' },
    large: { wide: true, home: ['y-3d-trou-grand', 'y-3d-ciel-grand'], full: ['y-3d-grand', 'y-3d-trou', 'y-3d-ciel'] },
    steps: [
      {
        title: { fr: 'Conception', en: 'Design' },
        text: {
          fr: 'Tout part du parcours. Chaque trou, chaque green, chaque bâtiment est sur la carte, et toute l’équipe du club travaille dessus.',
          en: 'Everything starts from the course. Every hole, every green, every building is on the map, and the whole club team works on it.',
        },
        views: ['y-dessiner', 'y-propositions'],
      },
      {
        title: { fr: 'Produit', en: 'Product' },
        text: {
          fr: 'Le greenkeeping est disponible : tâches, bons de travail, traitements et registre phytosanitaire. Treize autres modules s’ajouteront sur la même carte, des heures de départ à la caisse.',
          en: 'Greenkeeping is available: tasks, work orders, treatments and the plant protection register. Thirteen more modules will join it on the same map, from tee times to the point of sale.',
        },
        views: ['y-carte', 'y-signaler'],
      },
      {
        title: { fr: 'Technique', en: 'Engineering' },
        text: {
          fr: 'Une carte bâtie sur le LiDAR HD et les photos aériennes de l’IGN, un moteur 3D maison, et sur tablette un travail de terrain qui continue sans réseau.',
          en: 'A map built on LiDAR HD data and aerial photographs from IGN, the French mapping agency, an in-house 3D engine, and field work that carries on offline on a tablet.',
        },
        views: ['y-hors-ligne', 'y-gk-tablette'],
      },
      {
        title: { fr: 'Résultat', en: 'Result' },
        text: {
          fr: 'Le premier tracé du parcours arrive publié dans l’espace du club ; chaque modification suivante arrive en brouillon, que le club relit et publie.',
          en: 'The first drawing of the course arrives published in the club’s space; every later change arrives as a draft the club reviews and publishes.',
        },
        views: ['y-trace', 'y-publier'],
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
      { fr: 'Entrer dans la démo', en: 'Enter the demo (in French)', href: { fr: 'https://app.brigades.io/visite', en: 'https://app.brigades.io/visite' }, home: true },
    ],
    credit: { fr: 'Vrais écrans, données d’exemple', en: 'Real screens, sample data, in French' },
    large: { home: ['b-tableau'] },
    demo: true, // on the Apps page: components/Fenetre.astro instead of the points below
    steps: [
      {
        title: { fr: 'Conception', en: 'Design' },
        text: {
          fr: 'Un restaurant tient en trois lieux : la salle, la cuisine, le bureau. L’outil les réunit, et chacun y retrouve son travail.',
          en: 'A restaurant runs in three places: the dining room, the kitchen, the office. The tool brings them together, and everyone finds their own work in it.',
        },
        views: ['b-suivi'],
      },
      {
        title: { fr: 'Produit', en: 'Product' },
        text: {
          fr: 'Du planning de l’équipe aux fiches techniques : les réservations, les horaires, le stock, les achats et l’HACCP sont au même endroit.',
          en: 'From the team schedule to recipe costing: bookings, shifts, stock, purchasing and HACCP are in the same place.',
        },
        views: ['b-planning'],
      },
      {
        title: { fr: 'Technique', en: 'Engineering' },
        text: {
          fr: 'Une application web (Next.js) qui s’adapte à l’ordinateur, à la tablette et au téléphone, avec un assistant IA intégré.',
          en: 'A web app (Next.js) that adapts to desktop, tablet and phone, with a built-in AI assistant.',
        },
        views: ['b-telephones'],
      },
      {
        title: { fr: 'Résultat', en: 'Result' },
        text: {
          fr: 'Le chiffre d’affaires, le food cost, les pertes et les alertes de stock se lisent d’un coup d’œil, sur un jour, une semaine ou un mois.',
          en: 'Revenue, food cost, waste and stock alerts can be read at a glance, over a day, a week or a month.',
        },
        views: ['b-assistant'],
      },
    ],
  },
];
