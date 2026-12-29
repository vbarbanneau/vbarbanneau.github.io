// Yardage and Brigades. Every sentence comes from this repo or from a public page:
// - Yardage: yardage.io, yardage.io/club/ and yardage.io/a-propos/, read on 29 December 2026;
// - Brigades: the former portfolio texts and the captures of its demo (brigades.io was unreachable that day).
// `view` picks what the sticky screen shows during a step: `media` is one of the product's screens,
// `zoom` the scale (`zoomPhone` on a phone, where a whole screen is too small to read) and `at` the
// point it zooms on (percentages of the screen; `atPhone` on a phone). `src` is one file, or one per language.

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
    media: {
      draw: {
        src: { fr: '/assets/yardage-app-draw-fr.webp', en: '/assets/yardage-app-draw-en.webp' }, width: 1280, height: 800,
        alt: { fr: 'L’app Yardage en mode dessin : les trous, les bunkers et l’eau tracés sur la photo aérienne', en: 'The Yardage app in build mode: holes, bunkers and water drawn on the aerial photograph' },
        caption: { fr: 'Le dessin du parcours, golf de démonstration inventé. Fond : © IGN – Géoplateforme', en: 'Drawing the course, made-up demo golf club. Background: © IGN – Géoplateforme' },
      },
      map: {
        src: { fr: '/assets/yardage-app-map-fr.webp', en: '/assets/yardage-app-map-en.webp' }, width: 1280, height: 800,
        alt: { fr: 'La carte de l’app Yardage : la liste de ce qui est à traiter et la fiche du green du 1', en: 'The map of the Yardage app: the list of what needs doing and the details of green 1' },
        caption: { fr: 'La carte au quotidien, golf de démonstration inventé. Fond : © IGN – Géoplateforme', en: 'The map, day to day, made-up demo golf club. Background: © IGN – Géoplateforme' },
      },
      flyover: {
        video: { fr: '/assets/hero/yardage-fr.mp4', en: '/assets/hero/yardage-en.mp4' },
        poster: { fr: '/assets/hero/yardage-fr.webp', en: '/assets/hero/yardage-en.webp' }, width: 1280, height: 800,
        alt: { fr: 'Le nouvel accueil de yardage.io, sur un survol 3D d’un parcours', en: 'The new yardage.io home page, over a 3D flyover of a course' },
        caption: { fr: 'yardage.io. Survol réalisé avec le moteur interne de Yardage', en: 'yardage.io. Flyover made with Yardage’s in-house engine' },
      },
      versions: {
        src: { fr: '/assets/yardage-app-versions-fr.webp', en: '/assets/yardage-app-versions-en.webp' }, width: 1280, height: 800,
        alt: { fr: 'L’app Yardage : l’historique des versions publiées, à côté du parcours entier', en: 'The Yardage app: the history of published versions, next to the whole course' },
        caption: { fr: 'Les versions publiées, golf de démonstration inventé. Fond : © IGN – Géoplateforme', en: 'Published versions, made-up demo golf club. Background: © IGN – Géoplateforme' },
      },
    },
    steps: [
      {
        title: { fr: 'Conception', en: 'Design' },
        text: {
          fr: 'Tout part du parcours. Chaque trou, chaque green, chaque bâtiment est sur la carte, et toute l’équipe du club travaille dessus.',
          en: 'Everything starts from the course. Every hole, every green, every building is on the map, and the whole club team works on it.',
        },
        view: { media: 'draw', zoom: 1, zoomPhone: 1.5, at: [70, 40] },
      },
      {
        title: { fr: 'Produit', en: 'Product' },
        text: {
          fr: 'Le greenkeeping est disponible : tâches, bons de travail, traitements et registre phytosanitaire. Treize autres modules s’ajouteront sur la même carte, des heures de départ à la caisse.',
          en: 'Greenkeeping is available: tasks, work orders, treatments and the plant protection register. Thirteen more modules will join it on the same map, from tee times to the point of sale.',
        },
        view: { media: 'map', zoom: 1, zoomPhone: 1.7, at: [100, 14] },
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
        view: { media: 'versions', zoom: 1, zoomPhone: 1.7, at: [0, 22] },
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
      bookings: {
        src: '/assets/brigades-bookings.webp', width: 2880, height: 1800,
        alt: { fr: 'Les réservations de la semaine, jour par jour, avec l’heure, les couverts, la table et le statut', en: 'The week’s bookings, day by day, with time, covers, table and status' },
        caption: { fr: 'Les réservations, données d’exemple', en: 'The bookings, sample data, in French' },
      },
      planning: {
        src: '/assets/brigades-planning.webp', width: 2880, height: 1800,
        alt: { fr: 'Le planning de l’équipe : les services du midi et du soir, les absences et les heures de chacun', en: 'The team schedule: lunch and dinner shifts, absences and each person’s hours' },
        caption: { fr: 'Le planning, données d’exemple', en: 'The schedule, sample data, in French' },
      },
      dashboard: {
        src: '/assets/brigades-dashboard.webp', width: 2880, height: 1800,
        alt: { fr: 'Le tableau de bord sur 30 jours : chiffre d’affaires, food cost, pertes et alertes de stock', en: 'The dashboard over 30 days: revenue, food cost, waste and stock alerts' },
        caption: { fr: 'Le tableau de bord, données d’exemple', en: 'The dashboard, sample data, in French' },
      },
      phone: {
        src: '/assets/brigades-floor-phone.webp', width: 780, height: 1252, portrait: true,
        alt: { fr: 'Les tables occupées, sur un téléphone', en: 'The occupied tables, on a phone' },
        caption: { fr: 'La salle sur téléphone, données d’exemple', en: 'The dining room on a phone, sample data, in French' },
      },
    },
    steps: [
      {
        title: { fr: 'Conception', en: 'Design' },
        text: {
          fr: 'Un restaurant tient en trois lieux : la salle, la cuisine, le bureau. L’outil les réunit, et chacun y retrouve son travail.',
          en: 'A restaurant runs in three places: the dining room, the kitchen, the office. The tool brings them together, and everyone finds their own work in it.',
        },
        view: { media: 'bookings', zoom: 1.275, zoomPhone: 2.96, at: [91.1, 87.6], atPhone: [29.7, 46.6] },
      },
      {
        title: { fr: 'Produit', en: 'Product' },
        text: {
          fr: 'Du planning de l’équipe aux fiches techniques : les réservations, les horaires, le stock, les achats et l’HACCP sont au même endroit.',
          en: 'From the team schedule to recipe costing: bookings, shifts, stock, purchasing and HACCP are in the same place.',
        },
        view: { media: 'planning', zoom: 1.291, zoomPhone: 2.6, at: [87.2, 57.7], atPhone: [31.9, 74.0] },
      },
      {
        title: { fr: 'Technique', en: 'Engineering' },
        text: {
          fr: 'Une application web (Next.js) qui s’adapte à l’ordinateur, à la tablette et au téléphone, avec un assistant IA intégré.',
          en: 'A web app (Next.js) that adapts to desktop, tablet and phone, with a built-in AI assistant.',
        },
        view: { media: 'phone', zoom: 1, zoomPhone: 1.7, at: [50, 0] },
      },
      {
        title: { fr: 'Résultat', en: 'Result' },
        text: {
          fr: 'Le chiffre d’affaires, le food cost, les pertes et les alertes de stock se lisent d’un coup d’œil, sur un jour, une semaine ou un mois.',
          en: 'Revenue, food cost, waste and stock alerts can be read at a glance, over a day, a week or a month.',
        },
        view: { media: 'dashboard', zoom: 1.275, zoomPhone: 2.3, at: [91.1, 0.0], atPhone: [34.4, 31.5] },
      },
    ],
  },
];
