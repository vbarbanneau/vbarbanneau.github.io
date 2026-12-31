// The screens shown on the pages: public/assets/vues/<name>.webp, and <name>-tel.webp framed for a phone.
// `two`: one capture per language (<name>-fr, <name>-en). `medium`: a 1440 px version too (<name>-m).
// `film`: plays over the picture as soon as public/assets/films/<film>.mp4 exists; <film>-tel.mp4 on a phone.
export const views = {
  'y-3d-grand': { size: [1920, 1080], tel: [864, 1080], medium: true, film: 'y-etang', alt: { fr: 'Un golf en 3D, fait avec Yardage : un étang, un green et des arbres', en: 'A golf course in 3D, made with Yardage: a pond, a green and trees' } },
  'y-3d-trou': { size: [1400, 933], tel: [1000, 800], film: 'y-panorama-1', alt: { fr: 'Le green du 9 en 3D, avec ses deux bunkers et le club-house', en: 'Green 9 in 3D, with its two bunkers and the clubhouse' } },
  'y-3d-ciel': { size: [1400, 933], tel: [1000, 800], film: 'y-panorama-2', alt: { fr: 'Le green du 4 en 3D, avec son bunker, entre deux plans d’eau', en: 'Green 4 in 3D, with its bunker, between two ponds' } },
  'y-dessiner': { size: [766, 511], tel: [480, 384], two: true, alt: { fr: 'Le tracé d’un bunker sur la carte du parcours', en: 'Drawing a bunker on the course map' } },
  'y-propositions': { size: [838, 559], tel: [400, 320], two: true, alt: { fr: 'Une forme proposée par Yardage, à accepter ou à refuser', en: 'A shape suggested by Yardage, to accept or refuse' } },
  'y-carte': { size: [848, 565], tel: [392, 314], two: true, alt: { fr: 'La fiche du green du 1 : tâches, traitements et gazon', en: 'The sheet for green 1: tasks, treatments and turf' } },
  'y-signaler': { size: [848, 565], tel: [392, 314], two: true, alt: { fr: 'Le signalement d’un problème d’arrosage', en: 'Reporting an irrigation problem' } },
  'y-gk-tablette': { size: [1024, 683], tel: [500, 400], two: true, alt: { fr: 'Une tâche de terrain sur tablette', en: 'A course task on a tablet' } },
  'y-hors-ligne': { size: [726, 484], tel: [410, 328], two: true, alt: { fr: 'Un message en attente d’envoi, sans réseau', en: 'A message waiting to be sent, with no signal' } },
  'y-publier': { size: [900, 600], tel: [400, 320], two: true, alt: { fr: 'La relecture d’un changement avant publication', en: 'Reviewing a change before publishing' } },
  'y-trace': { size: [840, 560], tel: [700, 560], two: true, alt: { fr: 'Le tracé complet du parcours, avec ses trous numérotés', en: 'The full drawing of the course, with its numbered holes' } },
  'y-3d-trou-grand': { size: [1920, 1080], tel: [864, 1080], medium: true, film: 'y-panorama-1', alt: { fr: 'Le green du 9 en 3D, avec ses deux bunkers et le club-house', en: 'Green 9 in 3D, with its two bunkers and the clubhouse' } },
  'y-3d-ciel-grand': { size: [1920, 1080], tel: [864, 1080], medium: true, film: 'y-panorama-2', alt: { fr: 'Le green du 4 en 3D, avec son bunker, entre deux plans d’eau', en: 'Green 4 in 3D, with its bunker, between two ponds' } },
  'b-tableau': { size: [1800, 1125], tel: [780, 624], alt: { fr: 'Le tableau de bord de Brigades : chiffre d’affaires, food cost, pertes et alertes de stock', en: 'The Brigades dashboard: revenue, food cost, waste and stock alerts' } },
  'b-suivi': { size: [1600, 1067], tel: [750, 600], alt: { fr: 'Le suivi du service, table par table', en: 'Following the service, table by table' } },
  'b-salle-grand': { size: [1800, 1125], tel: [600, 480], alt: { fr: 'Le plan de salle, avec les tables occupées', en: 'The dining room plan, with occupied tables' } },
  'b-planning': { size: [1500, 1000], tel: [780, 624], alt: { fr: 'Le planning de l’équipe', en: 'The team schedule' } },
  'b-stock-grand': { size: [1800, 1125], tel: [720, 576], alt: { fr: 'Le stock et les produits sous le seuil', en: 'Stock, and products below their threshold' } },
  'b-telephones': { size: [1800, 1200], tel: [1000, 900], alt: { fr: 'La salle et une fiche technique sur téléphone', en: 'The dining room and a recipe sheet on a phone' } },
  'b-assistant': { size: [1170, 780], tel: [1000, 900], alt: { fr: 'Le coût des plats, comparé à leur cible', en: 'The cost of each dish, compared with its target' } },
  'g-accueil-ordi': { size: [1800, 1200], tel: [1100, 880], two: true, alt: { fr: 'L’accueil du site d’un golf inventé', en: 'The home page of a made-up golf club' } },
  'g-trou4-3d-ordi': { size: [1800, 1200], tel: [1100, 880], two: true, alt: { fr: 'Le trou numéro 4, en 3D', en: 'Hole number 4, in 3D' } },
  'g-telephones': { size: [1800, 1200], tel: [1000, 900], two: true, alt: { fr: 'Le même site sur téléphone', en: 'The same website on a phone' } },
  'b-accueil': { size: [1800, 1200], tel: [1100, 880], two: true, alt: { fr: 'L’accueil de brigades.io', en: 'The brigades.io home page' } },
};
