import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vbarbanneau.github.io',
  trailingSlash: 'always',
  // Every page keeps its current address (/sites/, /apps/, /vos-donnees/…).
  build: { format: 'directory' },
  // Keep the spaces of the source: line breaks between words must stay spaces.
  compressHTML: false,
  devToolbar: { enabled: false },
});
