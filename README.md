# SRIHER SDG website

The SDG Impact website of Sri Ramachandra Institute of Higher Education and Research: SDG 3, 4, 5, 6, 9, 13 and 17,
the evidence for July 2025 – June 2026, and the Impact Report books (2023–24 to 2025–26).

Built with Next.js 16. The finished site is **plain files** (HTML, images, PDFs). Any web server can host it:
no Node.js, database or VPS is needed on the server.

Live preview: https://jeyadev-jd.github.io/sriher-sdg/
Planned address: https://sdg.sriramachandra.edu.in

**IT team: start with `DEPLOY-CHECKLIST.md`** — what to set, add and check before going live.

---

## 1. What you need on your own computer

Only to build the site (not on the server):

- Node.js 22 or newer (https://nodejs.org, "LTS")
- Git

```bash
git clone https://github.com/jeyadev-jd/sriher-sdg.git
cd sriher-sdg
npm ci
```

## 2. Try it locally

```bash
npm run dev              # http://localhost:3000, reloads as you edit
```

---

## 3. Deploy: choose ONE option

The site address is set once, at build time, with `SITE_URL`. It is used for the canonical links, sitemap,
robots.txt and social-share tags, so it must match the address people will visit. If it is wrong, nothing
breaks for visitors, but search engines are sent to the wrong address.

### Option A: GitHub Pages (automatic, free, recommended)

Already set up. Every push to `main` builds and publishes the site (`.github/workflows/pages.yml`).
The workflow reads the address from the GitHub Pages settings, so nothing needs editing.

To move it to `sdg.sriramachandra.edu.in`:

1. SRIHER IT adds one DNS record:
   `sdg.sriramachandra.edu.in   CNAME   jeyadev-jd.github.io`
2. GitHub repo → **Settings → Pages → Custom domain**: enter `sdg.sriramachandra.edu.in`, save,
   then tick **Enforce HTTPS** once it is offered (can take up to an hour).
3. Push any commit (or **Actions → Deploy to GitHub Pages → Run workflow**).
   The site, sitemap and canonical links switch to the new address by themselves.

### Option B: SRIHER's own server (cPanel, Apache, Nginx, IIS, or the WordPress server)

Build the files on your computer:

```bash
SITE_URL=https://sdg.sriramachandra.edu.in npm run build:static
```

Windows (PowerShell):

```powershell
$env:SITE_URL="https://sdg.sriramachandra.edu.in"; npm run build:static
```

Then upload **everything inside the `out` folder** (including the hidden `.htaccess` file) to the web root of
`sdg.sriramachandra.edu.in`, for example `public_html/` in cPanel. That is all.

If the site has to live in a sub-folder instead of its own sub-domain
(for example `https://sriramachandra.edu.in/sdg/`), add the folder:

```bash
SITE_URL=https://sriramachandra.edu.in BASE_PATH=/sdg npm run build:static
```

and upload `out` into that `sdg/` folder.

**Apache / cPanel:** `out/.htaccess` already handles HTTPS redirect, `/about` → `/about/`, `/sdg6` → `/sdg-6/`,
the 404 page, caching, compression and security headers.

**Nginx:** add to the server block:

```nginx
root /var/www/sdg/out;
index index.html;
error_page 404 /404.html;
location / { try_files $uri $uri/ $uri/index.html =404; }
location ~* \.(webp|png|jpg|svg|css|js|woff2)$ { expires 1y; add_header Cache-Control "public, immutable"; }
location ~* \.pdf$ { expires 30d; }
```

### Option C: Node.js server (only if SRIHER prefers it)

```bash
npm run build
SITE_URL=https://sdg.sriramachandra.edu.in PORT=3000 npm start
```

This also sends the security headers from `next.config.ts` and uses `src/proxy.ts` for real 404s.
Keep it running with a process manager such as PM2 behind Nginx.

---

## 4. After the site is live on its final address

1. **Google Search Console** (https://search.google.com/search-console): add the property, choose the
   *HTML tag* method, copy only the code inside `content="..."`.
   - GitHub Pages: repo **Settings → Secrets and variables → Actions → Variables**, add
     `GOOGLE_SITE_VERIFICATION` with that code, then re-run the deploy.
   - Own server: build with `GOOGLE_SITE_VERIFICATION=<code> SITE_URL=... npm run build:static`.
   Then submit `https://sdg.sriramachandra.edu.in/sitemap.xml` in Search Console.
2. **Bing Webmaster Tools**: same, with the variable `BING_SITE_VERIFICATION`.
3. Link to the SDG site from sriramachandra.edu.in (menu or footer). This helps ranking more than anything else.

On GitHub Pages, every deploy also notifies Bing and other IndexNow search engines automatically.

---

## 5. Updating content

| What | Where |
|---|---|
| Goal text, highlights, photos, evidence links | `src/data/content.json` |
| Goal list, hero photos, SDG keywords | `src/data/site.ts` |
| News stories | `src/data/stories.json` |
| Previous-year report books (data) | `src/data/archive.json` |
| Report PDFs and flipbook page images | `public/reports/` (made by the LaTeX tools, kept off GitHub) |
| Photos | `public/img/photos/` (WebP) |

After editing, push to `main` (Option A) or rebuild and re-upload `out` (Option B).

## 6. Where the code is

- `src/app/page.tsx`: home page. `src/app/[slug]/page.tsx`: goal pages (`/sdg-3` …)
- `src/app/reports/`, `src/components/ReportsHub.tsx`, `pdfBook.tsx`, `Book.tsx`: reports and flipbook
- `src/app/contact/page.tsx`: contact page
- `src/lib/seo.ts`: site address, page tags, structured data
- `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `llms.txt/`, `llms-full.txt/`, `sdg-data.json/`, `ai/`:
  sitemap, robots.txt and the files for AI tools, generated at build time
- `src/proxy.ts`: real 404s and `/sdg6` → `/sdg-6` (Node.js server only; `.htaccess` does this on Apache)
- `scripts/build-static.mjs`: the `build:static` command
