# Portfolio

Portfolio (GitHub Pages user site) of the apps and websites I build: https://vbarbanneau.github.io/

Built with [Astro](https://astro.build): the source is in `src/`, `npm run build` writes plain HTML, CSS and a little JavaScript to `dist/`.

| Page | Purpose |
|---|---|
| `/` | hero, Yardage and Brigades, the offer with its starting prices, how I work, contact |
| `/apps/` | the two products and how I work |
| `/sites/` | the website offer; direct links `/sites/#tarifs`, `/sites/#pricing` and `/sites/#mesure` |
| `/contact/` | three email buttons, each with its subject |
| `/acces/` | the one door to the password-protected previews (`noindex`); it lists no name |
| `/legal/` | legal notice (LCEN, art. 6), French reference version, `noindex` |
| `/vos-donnees/` | GDPR notice (art. 14) for the people I write to, `noindex`; its address is in the messages, keep it |

## Work on it

```
npm install
npm run dev       # http://localhost:4321/
npm run build     # writes dist/
npm run check     # after a build: links, anchors, nothing loaded from another site, facts left to complete
```

## Where to change what

- **Switches:** `src/data/site.js`. `SHOW_NAPOLETANO` shows or hides the Napoletano card, `SHOW_PRIVATE_ACCESS` the "Private access" link in the footer.
- **Yardage and Brigades:** `src/data/products.js`: texts, role, links, screens and the zoom of each step. A `todo` shows "À compléter par Victor" on the page: replace it with the fact, or remove it. State only what a public page or this repo says.
- **Prices:** `src/fragments/OffreAccueil.astro` (the three starting prices) and `OffreSites.astro` (all the prices): change both, then replace `public/assets/pricing-en.pdf` and `pricing-fr.pdf`. The brochure source is kept outside this repo.
- **Notices:** `src/fragments/MentionsLegales.astro` and `VosDonnees.astro`. Publisher, host and data sections must stay true. No prospect name or data ever goes in this repo.
- **Colours, type, layout:** `src/styles/global.css`.
- **Hero animation:** `src/scripts/sky.js` (canvas, no library). **Everything else that moves:** `src/scripts/site.js`.

## Languages

Each text is written in both languages, `<T fr="…" en="…" />` or a pair of `<span lang data-l>`; the CSS shows the one of `<html lang>`. The language follows the browser until the visitor picks one. Addresses are the same in both languages.

## Rules

- No tracking, no analytics, nothing loaded from another site: the fonts (Syne and Instrument Sans, SIL Open Font License) are served with the pages.
- Every animation stops for visitors who ask for less motion, and the two that run by themselves have a Pause button.
- Previews and their passwords never appear here.

## Screens

`brigades-bookings`, `brigades-planning`, `brigades-dashboard` and `brigades-floor-phone` are captures of the Brigades demo (made-up restaurant « Le Petit Bistrot », sample data, 29 December 2026); `brigades-home-*.webp` come from brigades.io; `yardage-app-*` are screens of the Yardage app on its made-up demo club (« Golf du Moulin du Vieux Pays », background © IGN – Géoplateforme), taken from yardage.io; `hero/yardage-*` show the yardage.io home page of 28 December 2026: its own film under its real text.

## Publishing

`.github/workflows/publish.yml` builds the site and publishes `dist/` at each change on `main`. It runs `npm run check:publish` first: a broken link or a remaining "À compléter par Victor" stops it, and the version online stays.

First time, in this order:

1. in the repository, Settings > Pages > Source: choose "GitHub Actions" (until now: branch `main`, folder `/`);
2. merge this version into `main`;
3. check the pages online, including `/acces/` with a real preview.

To undo a change: revert its commit on `main`, which publishes again. The first publication cannot be undone by a revert alone: the former site has no build, so also set the source back to branch `main`, folder `/`.
