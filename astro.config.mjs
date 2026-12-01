// @ts-check
import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const site = 'https://sighash.xyz';

// https://astro.build/config
export default defineConfig({
  site,
  // GitHub Pages serves /audits/ and 301s /audits, so links and canonicals use the slash form.
  trailingSlash: 'always',
  integrations: [
    {
      // ponytail: no <lastmod>; add per-page git dates if the site grows past a handful of pages.
      name: 'sitemap',
      hooks: {
        'astro:build:done': ({ dir, pages }) =>
          writeFile(
            new URL('sitemap.xml', dir),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
              .filter((p) => !p.pathname.startsWith('404'))
              .map((p) => `<url><loc>${site}/${p.pathname}</loc></url>`)
              .join('\n')}\n</urlset>\n`,
          ),
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
