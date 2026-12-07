# Deploy checklist for the IT team

Go through this before the SDG site goes live on its final address. Full instructions are in `README.md`.
Tick each box. Anything marked **Required** will make the site rank under the wrong address, or not work, if skipped.

---

## A. Decide first

- [ ] **Final address.** Planned: `https://sdg.sriramachandra.edu.in`
      (if it changes, use the new address everywhere below)
- [ ] **Hosting.** One of:
      - GitHub Pages with the custom domain (recommended, free, auto-deploys on every push)
      - SRIHER's own server (cPanel / Apache / Nginx / IIS / the WordPress server)
      - a Node.js server (only if preferred)
- [ ] **Sub-domain or sub-folder.** `sdg.sriramachandra.edu.in` (sub-domain) or
      `sriramachandra.edu.in/sdg/` (sub-folder). The sub-domain is simpler.

## B. DNS and HTTPS — Required

- [ ] DNS record created by SRIHER IT:
      - GitHub Pages: `sdg.sriramachandra.edu.in  CNAME  jeyadev-jd.github.io`
      - own server: `sdg.sriramachandra.edu.in  A  <server IP>`
- [ ] HTTPS certificate active for the address (GitHub issues it by itself; on cPanel use AutoSSL / Let's Encrypt).
- [ ] `http://` opens and is redirected to `https://`.

## C. What to change before building — Required

| Setting | Where | Value |
|---|---|---|
| Site address | **GitHub Pages:** repo Settings → Pages → Custom domain. **Own server:** the `SITE_URL` in the build command | `https://sdg.sriramachandra.edu.in` (https, no trailing path) |
| Sub-folder (only if used) | `BASE_PATH` in the build command | e.g. `/sdg` — leave empty for a sub-domain |

The own-server build refuses to run without `SITE_URL`, and checks the result before you upload:

```bash
SITE_URL=https://sdg.sriramachandra.edu.in npm run build:static
```

All six lines must say `OK`. If any says `FAIL`, do not upload.

Nothing else in the code needs editing to change the address.

## D. Server settings (own server only)

**Apache / cPanel**
- [ ] Upload the **contents** of `out/` (not the folder itself) to the web root, e.g. `public_html/`.
- [ ] Hidden file `.htaccess` was uploaded too (turn on "show hidden files" in the cPanel File Manager).
- [ ] `mod_rewrite`, `mod_headers`, `mod_expires`, `mod_deflate` are enabled, and `AllowOverride All` is set for the folder
      (cPanel has these on by default).

**Nginx** — copy the server block from `README.md`, section 3, Option B.

**IIS** — set `404.html` as the custom 404 page and enable static compression.

**WordPress server** — put the site on its own sub-domain/folder; do not upload it into the WordPress theme or `wp-content`.

## E. Search engines — do on launch day

- [ ] **Google Search Console**: add the property for the final address, choose the *HTML tag* method,
      copy only the code inside `content="..."`.
      - GitHub Pages: repo Settings → Secrets and variables → Actions → **Variables** → `GOOGLE_SITE_VERIFICATION`, then re-run the deploy.
      - Own server: rebuild with `GOOGLE_SITE_VERIFICATION=<code>` added before `npm run build:static`, re-upload.
      - Press *Verify*, then **Sitemaps** → submit `https://sdg.sriramachandra.edu.in/sitemap.xml`.
- [ ] **Bing Webmaster Tools**: same, with `BING_SITE_VERIFICATION` (or import from Google Search Console).
- [ ] **Link from the main website**: add "SDG Impact" to the sriramachandra.edu.in menu or footer, pointing to the new address.
      This is the single biggest help for ranking.
- [ ] Update the link in SRIHER's Instagram / LinkedIn / Facebook bios if the SDG site is to be shared there.

On GitHub Pages the deploy also notifies Bing/IndexNow by itself. On an own server, send this once after upload
(replace nothing; the key file is already in `out/`):

```bash
curl "https://api.indexnow.org/indexnow?url=https://sdg.sriramachandra.edu.in/&key=45dd64a91513ecbf7ca872651c3b19d8"
```

## F. Content to confirm with IQAC before launch

- [ ] The 7 figures flagged earlier as not matching the evidence files exactly.
- [ ] SDG 9: whether to state that CEFTE is the *only* GLP-accredited centre in the country (site currently says only "GLP accreditation").
- [ ] SDG 9: which patent figure to lead with (IQAC register 109 filings vs convocation report 65 patents + 71 copyrights).
- [ ] SDG 5 Highlight 05: one photo shows a "World Breastfeeding Week-2024" banner, outside July 2025 – June 2026.
- [ ] SDG 5 Highlight 06: the staff yoga photo is used as a general well-being image; replace if a staff family/parent event photo exists.
- [ ] Contact page: phone numbers and the registrar / VC emails are still the ones to publish.
- [ ] Map position in the page tags (13.0383, 80.1398) — replace with the exact campus coordinates if IT has them (`src/lib/seo.ts`).

## G. Policy decisions

- [ ] `robots.txt` currently **allows** search engines **and AI crawlers** (ChatGPT, Claude, Perplexity, Gemini…) so the SDG work
      appears in AI answers. If SRIHER does not want AI tools to read the site, change it in `src/app/robots.ts`.
- [ ] Contact page embeds a Google Map (loads from google.com). Remove it in `src/app/contact/page.tsx` if third-party embeds are not allowed.

## H. Check after it is live (5 minutes)

Open each and confirm it loads over https:

- [ ] `/` home, `/sdg-3/` … `/sdg-17/`, `/reports/`, `/evidence/`, `/contact/`
- [ ] `/about` (no slash) opens the About page; `/sdg6` opens SDG 6
- [ ] `/this-does-not-exist/` shows the site's own "not found" page
- [ ] `/sitemap.xml` and `/robots.txt` show the **final** address, not `github.io`
- [ ] View page source of the home page: `<link rel="canonical" href="https://sdg.sriramachandra.edu.in/">`
- [ ] Reports page: open a book, turn pages, download a PDF
- [ ] On a phone: the menu, the report flipbook, the contact page
- [ ] https://pagespeed.web.dev with the home page: no red items under "SEO"
- [ ] https://search.google.com/test/rich-results with a goal page: FAQ and Organization detected

## I. Later updates

- Content changes: edit the files listed in `README.md` section 5.
- GitHub Pages: push to `main`; it redeploys in about 3 minutes.
- Own server: rebuild with the same `SITE_URL` and re-upload `out/`.
- The report PDFs and flipbook pages are generated with the LaTeX tools kept off GitHub; ask the site owner for them when the next year's report is made.
