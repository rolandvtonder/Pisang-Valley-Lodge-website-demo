// @ts-check
import {readdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The live domain. Canonical URLs, the sitemap and social cards are built from it.
// The GitHub Pages demo overrides these with SITE_URL and BASE_PATH (see
// .github/workflows/deploy.yml); a normal build is for www.pvl.co.za.
const SITE = process.env.SITE_URL ?? 'https://www.pvl.co.za';
const BASE = process.env.BASE_PATH ?? '/';
const subfolder = BASE.replace(/\/$/, '');

/**
 * Pages and data use root links like href="/rooms/". When the site is built
 * into a sub-folder (the GitHub Pages demo), prefix those links in the
 * finished HTML. Astro's own asset URLs already carry the folder, so they
 * are left alone.
 */
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      /** @param {{dir: URL}} options */
      'astro:build:done': async ({dir}) => {
        if (!subfolder) return;
        const name = subfolder.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const attr = new RegExp(`(\\s(?:href|src|action)=")/(?!/|${name}(?:/|"))`, 'g');
        const root = fileURLToPath(dir);
        const files = (await readdir(root, {recursive: true})).filter((f) => f.endsWith('.html'));
        await Promise.all(
          files.map(async (f) => {
            const file = path.join(root, f);
            const html = await readFile(file, 'utf8');
            await writeFile(file, html.replace(attr, `$1${subfolder}/`));
          }),
        );
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap({filter: (page) => !page.includes('/404')}), prefixRootLinks()],
  vite: {plugins: [tailwindcss()]},
  // Old pvl.co.za addresses -> new pages, so links and search rankings carry over.
  // Ask your host to add the same rules as real 301s (see README). Not needed
  // for the demo, which has no old addresses.
  redirects: subfolder
    ? {}
    : {
        '/our-suites': '/rooms/',
        '/home-page/about-us': '/the-lodge/',
        '/plett-beaches': '/plettenberg-bay/beaches/',
        '/scenic-drives': '/plettenberg-bay/scenic-drives/',
        '/robberg-peninsula': '/plettenberg-bay/robberg-nature-reserve/',
        '/plett-history': '/plettenberg-bay/',
        '/visual-tour/living-room': '/the-lodge/',
        '/visual-tour/patio': '/the-lodge/',
        '/visual-tour/garden': '/the-lodge/',
        '/visual-tour/swimming-pool': '/the-lodge/',
        '/visual-tour/entrance-gate': '/contact/',
        '/visual-tour/rooms/room-1-2-3': '/rooms/spacious-twin-king-room/',
        '/visual-tour/rooms/room-4': '/rooms/double-twin-room/',
        '/visual-tour/rooms/room-5-6': '/rooms/family-room/',
      },
});
