# Portfolio

Portfolio (GitHub Pages user site) of the apps and websites I build: https://vbarbanneau.github.io/

Built with [Astro](https://astro.build): the source is in `src/`, `npm run build` writes plain HTML, CSS and a little JavaScript to `dist/`.

| Page | Purpose |
|---|---|
| `/` | hero, Yardage and Brigades, the offer with its starting prices, how I work, contact |
| `/apps/` | the two products in detail and how I work |
| `/sites/` | the website offer; direct links `/sites/#tarifs`, `/sites/#pricing` and `/sites/#mesure` |
| `/contact/` | a message that writes itself, then email, WhatsApp and LinkedIn |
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
- **Yardage and Brigades:** `src/data/products.js`: texts, role, links, and which screens go where. A `todo` shows "À compléter par Victor" on the page: replace it with the fact, or remove it. State only what a public page or this repo says.
- **Screens and films:** `src/data/views.js` lists them; the files are in `public/assets/vues/` (one framed for a computer, one `-tel` for a phone) and `public/assets/films/`. A film plays over its picture as soon as its file is there. One film at a time: two films side by side take turns.
- **Prices:** `src/fragments/OffreAccueil.astro` (the three starting prices) and `OffreSites.astro` (all the prices): change both, then replace `public/assets/pricing-en.pdf` and `pricing-fr.pdf`. The brochure source is kept outside this repo.
- **Notices:** `src/fragments/MentionsLegales.astro` and `VosDonnees.astro`. Publisher, host and data sections must stay true. No prospect name or data ever goes in this repo.
- **Colours, type, layout:** `src/styles/global.css`; the top of the home page: `src/styles/haut.css`.
- **Top of the home page:** `src/scripts/haut.js` (canvas, no library) draws `public/assets/plan.json`, computed from the two screens it ends on: compute it again if one of them changes. The same file moves the real screens at the top of the Apps page (`src/fragments/HautApps.astro`).
- **Sky:** `src/scripts/ciel.js` (WebGL2, dark theme only), with `public/assets/ciel*.webp` when it cannot run. Victor approved this drawing: ask him before any change.
- **Message, method, films, themes:** `src/scripts/page.js`. **Notes to tidy, price choice, private access:** `src/scripts/pages.js`.

## Languages

Each text is written in both languages, `<T fr="…" en="…" />` or a pair of `<span lang data-l>`; the CSS shows the one of `<html lang>`. The language follows the browser until the visitor picks one; the theme is dark until then. Addresses are the same in both languages.

## Rules

- No tracking, no analytics, nothing loaded from another site: the font (Instrument Sans, SIL Open Font License) is served with the pages.
- Every animation stops for visitors who ask for less motion, and every film has a pause button.
- Previews and their passwords never appear here.

## Screens

`b-*` are captures of the Brigades demo (made-up restaurant, sample data, December 2026) and `b-accueil-*` of brigades.io. `y-*` are screens of Yardage on a made-up golf course, `y-3d-*` and the films come from its 3D engine, `g-*` show the website of a made-up golf club (relief and photo © IGN). No supplier, client or real course can be read on them: check it before adding one.

## Publishing

`.github/workflows/publish.yml` builds the site and publishes `dist/` at each change on `main`. It runs `npm run check:publish` first: a broken link or a remaining "À compléter par Victor" stops it, and the version online stays.

First time, in this order:

1. in the repository, Settings > Pages > Source: choose "GitHub Actions" (until now: branch `main`, folder `/`);
2. merge this version into `main`;
3. check the pages online, including `/acces/` with a real preview.

To undo a change: revert its commit on `main`, which publishes again. The first publication cannot be undone by a revert alone: the former site has no build, so also set the source back to branch `main`, folder `/`.
