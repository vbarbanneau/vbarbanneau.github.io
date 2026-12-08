# Sites

Home page (GitHub Pages user site) listing the websites I have built: https://vbarbanneau.github.io/

Static site, no build step: `index.html`, `style.css`, `app.js` (vanilla JS), and the list of sites in `sites.json`. The home page is open to search engines (`robots.txt`, `sitemap.xml`); each site decides its own indexing (the current ones are `noindex`).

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
   | `category` | `app` (web app, shown first, in larger cards) or `site` |
   | `name` | name shown on the card |
   | `label` | small tag, e.g. `Concept · 5★ hotel · Paris 17th` |
   | `description` | one or two accurate sentences |
   | `url` | public address of the site |
   | `image` | thumbnail path, e.g. `assets/<slug>.webp` |
   | `accent` | accent line and dot colour (hex) |
   | `status` | optional: development status, shown with a pulsing dot (used on the apps) |
   | `role` | optional: my role on the project, shown above `meta` |
   | `meta` | year and technology, e.g. `2026 · Astro` |
   | `protected` | optional: `true` when the site is a private preview behind a password; the card says so |
   | `fr` | French `label`, `description`, `status` and `role` (the page switches between English and French) |

2. **Add a thumbnail** to `assets/`: a capture of the live site's home page at 1440 × 900, scaled to 1200 × 750, as WebP (under 200 KB). The existing captures were made with Playwright; the scripts live in `_work/` (ignored by Git).

3. **Tag the new site's repository with the `site` topic**, so it shows up behind the "vbarbanneau on GitHub" footer link:

   ```
   gh repo edit vbarbanneau/<repo> --add-topic site
   ```

No tracking and no third-party scripts: only the fonts come from Google Fonts.

## Website pricing

The "Website pricing" link next to the Sites heading opens the pricing brochure in a dialog, in the language of the page. It shows `assets/pricing-en.webp` or `assets/pricing-fr.webp` and offers the matching `assets/pricing-en.pdf` or `assets/pricing-fr.pdf` for download. All four are exported from the brochure source (one file per language), which is kept outside this repo: when the prices change, export both languages again and replace the four files.
