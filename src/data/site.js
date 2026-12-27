// The switches of the portfolio. Change a value here, rebuild, and every page follows.

// Napoletano card on the Websites page: true shows it, false leaves no trace of it in the built site.
export const SHOW_NAPOLETANO = false;

// "Private access" link in the footer and its page (/acces/).
export const SHOW_PRIVATE_ACCESS = true;

// Facts only Victor can supply show as "à compléter par Victor".
// Fill the matching `todo` in products.js; `npm run check` lists what is left.

export const napoletano = {
  name: 'Napoletano',
  url: 'https://vbarbanneau.github.io/napoletano/',
  label: { fr: 'Aperçu · Restaurant italien · Deauville', en: 'Preview · Italian restaurant · Deauville' },
  text: {
    fr: 'Refonte du site d’une trattoria napolitaine rue Mirabeau : la carte se lit comme un menu imprimé, avec galerie et réservation, dans une salle bleu marine.',
    en: 'Redesign of the website of a Neapolitan trattoria on rue Mirabeau: the menu reads like a printed card, with a gallery and booking, in a navy-blue dining room.',
  },
};
