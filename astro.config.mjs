// @ts-check
import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The live domain. Canonical URLs, the sitemap and social cards are built from it.
export default defineConfig({
  site: 'https://www.pvl.co.za',
  trailingSlash: 'ignore',
  integrations: [sitemap({filter: (page) => !page.includes('/404')})],
  vite: {plugins: [tailwindcss()]},
  // Old pvl.co.za addresses -> new pages, so links and search rankings carry over.
  // Ask your host to add the same rules as real 301s (see README).
  redirects: {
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
