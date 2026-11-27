# Piesang Valley Lodge website

Static, multi-page website for Piesang Valley Lodge, Plettenberg Bay, built with
Astro 7, Tailwind CSS v4 and Lenis. Every page is plain pre-rendered HTML, so it
is fast and fully readable by search engines.

## Working on it

```bash
npm install
npm run dev       # local site at http://localhost:4321
npm run build     # production site in dist/
npm run preview   # serve the built site at http://localhost:4321
npm run lint      # type-check
```

## Where things live

| What | File |
| --- | --- |
| Phone, email, address, rating, rooms, rates, activities, Plett guide, FAQs, guest reviews | `src/data/site.ts` |
| Photos and their alt text | `src/data/photos.ts` (files in `src/assets/photos/`) |
| Logo | `src/assets/brand/pvl-logo.png` |
| Colours and fonts | `@theme` block in `src/styles/global.css` |
| Scroll, menu, booking and gallery behaviour | `src/scripts/main.ts` |

Photos are converted to responsive WebP/AVIF automatically at build time, so you
can drop in full-size JPEGs.

**To show guest reviews:** paste them into `testimonials` in `src/data/site.ts`
(get the guest's permission first). Empty, the site shows the Google rating and links.

**To change rates:** edit `fromRate` on each room. `null` shows "Rates on request".
The rates on the site are the rack rates the NightsBridge engine showed in November 2026.

## Booking (NightsBridge)

Bookings stay on NightsBridge (property **11206**), so availability is never
out of sync. Every "Check availability" form opens:

```
https://book.nightsbridge.com/11206?startdate=YYYY-MM-DD&enddate=YYYY-MM-DD
```

with the guest's dates filled in (in a new tab). This was tested against the live engine.

The "Official website" price on Google Hotels comes from NightsBridge's Google
connection (Google's free booking links), not from the website, so it keeps working.
After launch:

1. In **Google Business Profile**, set the website to `https://www.pvl.co.za/`
   and the booking link to `https://book.nightsbridge.com/11206`.
2. In **Google Search Console**, verify the domain and submit
   `https://www.pvl.co.za/sitemap-index.xml`.
3. Ask NightsBridge support to confirm that Google free booking links / Hotel Ads
   are active for your property, and to point any "back to website" link at the new site.

## Client demo (GitHub Pages)

Every push to `main` publishes a demo to
https://rolandvtonder.github.io/Pisang-Valley-Lodge-website-demo/
(workflow: `.github/workflows/deploy.yml`). The demo is built into that
sub-folder and marked `noindex`, so Google never lists it in place of the real
site. A normal `npm run build` is still the www.pvl.co.za version.

One-time setup: in the repo go to **Settings → Pages** and set
**Source** to **GitHub Actions**.

## Hosting

Upload the contents of `dist/` to any static host (your current host, Netlify,
Cloudflare Pages or Vercel). The canonical domain is set in `astro.config.mjs` (`site`).

Old pvl.co.za URLs (e.g. `/our-suites`, `/robberg-peninsula`) are redirected to
the new pages. The build makes redirect pages for these; for the best SEO, also
add them as server-side **301** redirects. On Apache, add this to `.htaccess`:

```apache
Redirect 301 /our-suites /rooms/
Redirect 301 /home-page/about-us /the-lodge/
Redirect 301 /plett-beaches /plettenberg-bay/beaches/
Redirect 301 /scenic-drives /plettenberg-bay/scenic-drives/
Redirect 301 /robberg-peninsula /plettenberg-bay/robberg-nature-reserve/
Redirect 301 /plett-history /plettenberg-bay/
Redirect 301 /visual-tour/rooms/room-1-2-3 /rooms/spacious-twin-king-room/
Redirect 301 /visual-tour/rooms/room-4 /rooms/double-twin-room/
Redirect 301 /visual-tour/rooms/room-5-6 /rooms/family-room/
ErrorDocument 404 /404.html
```

## SEO built in

- A unique title, meta description and canonical URL on every page
- Open Graph and Twitter cards (1200×630 image generated per page)
- Schema.org JSON-LD: `LodgingBusiness` (address, contact, amenities, booking
  action), `HotelRoom` with offers on each room page, `BreadcrumbList`, `FAQPage`,
  `Article` on the guide pages, `ItemList`, `ImageGallery` and `ContactPage`
- `sitemap-index.xml` and `robots.txt`
- Semantic headings, descriptive alt text on every photo, fast static pages and
  responsive images
