# SRIHER SDG website (Next.js)

Next.js 16 (App Router, Node.js server). Covers SDG 3, 4, 5, 6, 9, 13 and 17 only.

## Run

```bash
npm install
npm run build
PORT=3000 npm start      # production server
npm run dev              # live reload while editing
```

Set `SITE_URL` (default `https://sdg.sriramachandra.edu.in`) for canonical links, sitemap and social tags. On GitHub Pages the workflow reads the address and path from the Pages settings, so a custom domain is picked up automatically.

## Where things are

- `src/data/content.json`: verified text, photos, all 69 evidence links from `Overall Link.xlsx` and each goal's progress report
- `src/data/site.ts`: goal list (3, 4, 5, 6, 9, 13, 17), hero photos, SDG keywords, home-page pillars
- `src/app/page.tsx`: home page. `src/app/[slug]/page.tsx`: goal pages (`/sdg-3` and so on)
- `src/components/Book.tsx`: the full-screen flipbook. `BookLauncher.tsx`: the button at top right
- `src/proxy.ts`: real 404s; redirects `/sdg6` to `/sdg-6`
- `public/img`: WebP photos, SDG icons, logo

## Why it is fast

Every page is built ahead of time as static HTML. There are no animation libraries: the effects are CSS
plus IntersectionObserver. The flipbook code loads only when someone taps the book button.
Photos are WebP (5 MB in total, down from 17 MB) and served as AVIF/WebP at the right size, with year-long caching.
