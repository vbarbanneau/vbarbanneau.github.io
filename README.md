# Sites

Portfolio (GitHub Pages user site) of the apps and websites I have built: https://vbarbanneau.github.io/

Three pages, each one a separate entry point that can be sent on its own:

- `index.html`: overview, with the product screens, one entry for the apps and one for the websites, the key figures of the redesigns and how I work;
- `apps/`: the business apps, as proofs of concept (Yardage Club, Brigades), one large section each;
- `sites/`: the websites of my own products as proofs of concept (Yardage, Brigades), then the private previews of client sites and redesign concepts, with their measured results and the pricing brochure.

The pricing brochure has a direct link for posts and bios: https://vbarbanneau.github.io/sites/#pricing (`#tarifs` works too) opens it on load; closing it drops the hash.

The legal notice required by French law (LCEN, art. 6) is in `legal/`, in French (reference version) and English, linked from every footer. It is `noindex` and stays out of `sitemap.xml`. Publisher, host and data sections must stay true: update it if the business details, the host or the data the site handles change (a new font source, a form, a script).

`vos-donnees/` tells the people I write to about my services what I do with their data (GDPR, art. 14), in French (reference version) and English. Its link goes in the prospecting messages, so keep its address stable. It is linked from the legal notice, `noindex` and out of `sitemap.xml`. Its durations and commitments follow the prospecting rules (kept outside this repo): change both together. No prospect name or data ever goes in this repo.

Static site, no build step: the three pages, `style.css`, `app.js` (vanilla JS, shared by all the pages) and the list of sites in `sites.json`. The top bar, contact block and footer are repeated in the pages: keep them identical. A short inline script in each `<head>` picks the language before the first paint. The language follows the browser (French for a French browser, English otherwise) until the visitor picks one. The home page is open to search engines (`robots.txt`, `sitemap.xml`); each site decides its own indexing (the current ones are `noindex`).

## Run locally

From the repository root:

```
python -m http.server
```

then open http://localhost:8000/ (the page fetches `sites.json`, so opening the file directly will not show the list).

## Add a site

1. **Add an entry to `sites.json`**, after the others (file order is card order):

   | Field | Purpose |
   |---|---|
   | `slug` | short id, also the thumbnail file name |
   | `category` | `app` (web app, on the Apps page) or `site` (on the Websites page) |
   | `poc` | optional: `true` for my own products (proofs of concept, larger cards at the top); other sites go under "Private previews" |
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

3. **Tag the new site's repository with the `site` topic**, so it shows up behind the "vbarbanneau on GitHub" footer link:

   ```
   gh repo edit vbarbanneau/<repo> --add-topic site
   ```

No tracking and no third-party scripts: only the fonts come from Google Fonts.

## Home page screens

The hero alternates between the home pages of Yardage and Brigades. Each has a poster and a silent loop per language in `assets/hero/` (`<product>-<en|fr>.webp`, 960 × 600, and `.mp4`, 1280 × 800); only the page's language is downloaded, and the loop only after the page has loaded. Nothing moves with reduced motion. The files go out of date when those sites change: record them again with `node _work/rec-hero.js <temporary folder>` (the script is local, like the other capture scripts; it needs Playwright, Chrome and ffmpeg).

## Measured results

The key figures on the home page are averages computed by `app.js` from the `results` that have an old site; nothing is typed by hand. The figures on the preview cards come from the local before and after report of each client site (one PDF per site, never published). After a report is generated, copy its figures here from the reports folder:

```
node _outil/vers-portfolio.mjs <path to this repo>/sites.json
```

## Website pricing

The "Website pricing" link under the intro of the Websites page opens the pricing brochure in a dialog, in the language of the page. It shows `assets/pricing-en.webp` or `assets/pricing-fr.webp` and offers the matching `assets/pricing-en.pdf` or `assets/pricing-fr.pdf` for download. All four are exported from the brochure source (one file per language), which is kept outside this repo: when the prices change, export both languages again and replace the four files.
