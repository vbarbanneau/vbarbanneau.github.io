# Sites

Portfolio (GitHub Pages user site) of the apps and websites I have built: https://vbarbanneau.github.io/

Four pages, each one a separate entry point that can be sent on its own:

- `index.html`: what I do, the published prices, my two products and how I work;
- `sites/`: the website offer with its prices, the free measurement and the websites of my own products. The direct links for posts and bios, `sites/#tarifs` and `sites/#pricing`, land on the prices;
- `apps/`: the business apps (Yardage, Brigades) and how I build them;
- `contact/`: three email buttons, each with its subject.

The legal notice required by French law (LCEN, art. 6) is in `legal/`, in French (reference version) and English, linked from every footer. It is `noindex` and stays out of `sitemap.xml`. Publisher, host and data sections must stay true: update it if the business details, the host or the data the site handles change (a new font source, a form, a script).

`vos-donnees/` tells the people I write to about my services what I do with their data (GDPR, art. 14), in French (reference version) and English. Its link goes in the prospecting messages, so keep its address stable. It is linked from the legal notice, `noindex` and out of `sitemap.xml`. Its durations and commitments follow the prospecting rules (kept outside this repo): change both together. No prospect name or data ever goes in this repo.

Static site, no build step. The text of the pages is in their HTML, in both languages: each pair is `<span lang="fr" data-l="fr">…</span><span lang="en" data-l="en">…</span>` and `style.css` shows the one of `<html lang>`. `app.js` (vanilla JS, shared by all the pages) switches the language, fills in the email and WhatsApp links, runs the price tabs of the home page and renders the private previews from `sites.json`. The top bar, contact block, footer and phone tab bar are repeated in the pages: keep them identical. A short inline script in each `<head>` picks the language before the first paint. The language follows the browser (French for a French browser, English otherwise) until the visitor picks one; without JavaScript the pages show in English. The pages are open to search engines (`robots.txt`, `sitemap.xml`), except the two notices; each site decides its own indexing.

## Run locally

From the repository root:

```
python -m http.server
```

then open http://localhost:8000/.

## Prices

The prices are written in `index.html` (the three lists) and in `sites/index.html` (the offer cards): change both, then export the brochure again in both languages and replace `assets/pricing-en.pdf`, `assets/pricing-fr.pdf` and the matching `.webp` files. The brochure source is kept outside this repo.

## Private previews

`sites/` shows a "Private previews" section for every entry of `sites.json` whose `category` is `site` and that is not `poc`. With no such entry, the section stays hidden. The other entries describe my own products; their cards on the pages are written in the HTML.

## Add a site

1. **Add an entry to `sites.json`**, after the others (file order is card order):

   | Field | Purpose |
   |---|---|
   | `slug` | short id, also the thumbnail file name |
   | `category` | `app` (web app) or `site` (website; a client preview is one) |
   | `poc` | optional: `true` for my own products; the other sites show under "Private previews" |
   | `name` | name shown on the card |
   | `label` | small tag, e.g. `Concept · 5★ hotel · Paris 17th` |
   | `description` | one or two accurate sentences |
   | `pitch` | apps only: the one sentence of the app's section |
   | `points` | apps only: three short strong points (a list), each a fact from the description |
   | `caption` | apps only: alternative text of the app's capture |
   | `url` | public address of the site |
   | `image` | thumbnail path, e.g. `assets/<slug>.webp` |
   | `imageSmall` | optional: the same capture at 640 × 400, for phones |
   | `accent` | accent line and dot colour (hex) |
   | `status` | optional: development status, shown with a dot (used on the apps) |
   | `role` | optional: my role on the project |
   | `meta` | year and technology, e.g. `2026 · Astro` |
   | `protected` | optional: `true` when the site is a private preview behind a password: the card says so and has one button, which opens the preview's password screen (or the page itself once that screen has remembered the password) |
   | `results` | optional: measured results of the home page, each one `[old site, new site]` (`null` for a first site): `performance` (mobile Lighthouse), `weight` (bytes), `cookies`, plus `scripts` and `trackers` (not shown). Do not type them: they come from the delivery report (see below) |
   | `fr` | French `label`, `description`, `status`, `role`, `pitch`, `points` and `caption` (the page switches between English and French) |

2. **Add a thumbnail** to `assets/`: a capture of the live site's home page at 1440 × 900, scaled to 1200 × 750, as WebP (under 200 KB). The existing captures were made with Playwright; the scripts live in `_work/` (ignored by Git).

## Measured results

The figures on the preview cards come from the local before and after report of each client site (one PDF per site, never published). After a report is generated, copy its figures here from the reports folder:

```
node _outil/vers-portfolio.mjs <path to this repo>/sites.json
```

## Brigades screens

`assets/brigades-home-*.webp` are captures of the brigades.io marketing site and `assets/brigades-recipe*.webp` are captures of the Brigades demo (recipe card, sample data; the phone one has the read-only banner cropped), all taken on 21 December 2026. The app screens on the marketing site are redrawn with sample figures; the captions say which is which. Capture them again when that site changes.

No tracking and no third-party scripts: only the fonts come from Google Fonts.
