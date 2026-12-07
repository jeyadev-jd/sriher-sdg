# Deploy guide for the IT team (step by step)

The site builds into **plain files** (HTML, images, PDFs) in a folder called `out`. Any web host can serve it:
no database, no PHP, no Node.js on the server. Follow the parts in order. Tick each box.

> **The one rule:** the site's address (`SITE_URL`) must be set at build time and must match the address
> visitors use. If it is wrong the site still opens, but Google indexes the wrong address.
> Planned address: `https://sdg.sriramachandra.edu.in`

---

## Part 1 — Decide (before anything else)

- [ ] **Step 1.1** Confirm the final address. If it is not `https://sdg.sriramachandra.edu.in`, use the new one everywhere below.
- [ ] **Step 1.2** Sub-domain (`sdg.sriramachandra.edu.in`, simpler) or sub-folder (`sriramachandra.edu.in/sdg/`).
      For a sub-folder also set `BASE_PATH=/sdg`.
- [ ] **Step 1.3** Choose ONE host from Part 3. Settings for each are already in the project:

| Host | Settings file already included | Cost |
|---|---|---|
| GitHub Pages (current) | `.github/workflows/pages.yml` | free |
| cPanel / Apache | `.htaccess` (in the build) | existing |
| Nginx (VPS, AWS EC2, Lightsail, any cloud VM) | `deploy/nginx/sdg.conf` | existing |
| Windows IIS | `web.config` (in the build) | existing |
| AWS S3 + CloudFront | `deploy/aws/cloudfront-function.js` | low |
| AWS Amplify Hosting | `amplify.yml` | low |
| Azure Static Web Apps | `staticwebapp.config.json` (in the build) | free tier |
| Netlify / Cloudflare Pages | `_headers`, `_redirects` (in the build) | free tier |
| Google Firebase Hosting | `firebase.json` | free tier |
| Node.js server | `next.config.ts`, `src/proxy.ts` | existing |

## Part 2 — Build the site

Skip for GitHub Pages, Amplify, Azure, Netlify and Cloudflare: they build by themselves.

- [ ] **Step 2.1** On any computer install **Node.js 22 LTS** (https://nodejs.org) and **Git**.
- [ ] **Step 2.2** Get the code:
  ```bash
  git clone https://github.com/jeyadev-jd/sriher-sdg.git
  cd sriher-sdg
  npm ci
  ```
- [ ] **Step 2.3** Build with the final address:
  ```bash
  SITE_URL=https://sdg.sriramachandra.edu.in npm run build:static
  ```
  Windows PowerShell:
  ```powershell
  $env:SITE_URL="https://sdg.sriramachandra.edu.in"; npm run build:static
  ```
  Sub-folder: also set `BASE_PATH=/sdg` (PowerShell: `$env:BASE_PATH="/sdg";`).
- [ ] **Step 2.4** Read the last lines. All six must say `OK`:
  ```
  OK   home page
  OK   404 page
  OK   .htaccess
  OK   canonical link
  OK   sitemap address
  OK   robots.txt sitemap line
  ```
  Any `FAIL` → **do not upload**. The build also stops by itself if `SITE_URL` is missing or not `https://host`.
- [ ] **Step 2.5** The result is the `out` folder (about 200 MB, mostly report pages and PDFs). Upload its **contents**, not the folder.

---

## Part 3 — Host it (only the section for the host chosen in Step 1.3)

### 3A. GitHub Pages (already live at https://jeyadev-jd.github.io/sriher-sdg/)

1. [ ] SRIHER IT adds DNS: `sdg.sriramachandra.edu.in  CNAME  jeyadev-jd.github.io`
2. [ ] GitHub repo → **Settings → Pages → Custom domain** → `sdg.sriramachandra.edu.in` → **Save**.
3. [ ] Wait for the green DNS check, then tick **Enforce HTTPS** (up to 1 hour).
4. [ ] **Actions → Deploy to GitHub Pages → Run workflow**. The address switches everywhere by itself.

### 3B. cPanel / Apache (shared hosting or SRIHER's web server)

1. [ ] DNS: `sdg.sriramachandra.edu.in  A  <server IP>` (or create the sub-domain in cPanel → **Domains**).
2. [ ] cPanel → **SSL/TLS Status** → run **AutoSSL** for the sub-domain.
3. [ ] Do Part 2.
4. [ ] cPanel → **File Manager** → Settings → tick **Show hidden files**.
5. [ ] Open the sub-domain's document root (shown in **Domains**), empty it.
6. [ ] Zip the contents of `out`, upload the zip, **Extract**, delete the zip.
7. [ ] Confirm `.htaccess` is there. It handles HTTPS, `/about` → `/about/`, `/sdg6` → `/sdg-6/`, 404, caching, compression and security headers.
8. [ ] If pages show "500 error": ask the host to enable `mod_rewrite` and `mod_headers`, and `AllowOverride All`.

### 3C. Nginx on a VPS or cloud VM (AWS EC2, AWS Lightsail, Azure VM, Google Compute, DigitalOcean)

1. [ ] DNS: `sdg.sriramachandra.edu.in  A  <server public IP>`. Open ports 80 and 443 in the firewall / security group.
2. [ ] Install (Ubuntu/Debian): `sudo apt install nginx certbot python3-certbot-nginx`
3. [ ] Do Part 2, then copy: `rsync -av --delete out/ user@server:/var/www/sdg/out/`
4. [ ] Copy `deploy/nginx/sdg.conf` to `/etc/nginx/sites-available/sdg.conf`; check `server_name` and `root`.
5. [ ] `sudo ln -s /etc/nginx/sites-available/sdg.conf /etc/nginx/sites-enabled/`
6. [ ] Certificate: `sudo certbot --nginx -d sdg.sriramachandra.edu.in`
7. [ ] `sudo nginx -t && sudo systemctl reload nginx`

### 3D. Windows Server IIS

1. [ ] Install the **IIS URL Rewrite** module (https://www.iis.net/downloads/microsoft/url-rewrite).
2. [ ] IIS Manager → **Add Website** → physical path e.g. `C:\inetpub\sdg`, host name `sdg.sriramachandra.edu.in`, HTTPS binding with the certificate.
3. [ ] Do Part 2, copy the contents of `out` into `C:\inetpub\sdg`. `web.config` is included (HTTPS redirect, 404, `/sdg6`, WebP type, caching, headers).
4. [ ] DNS: `A` record to the server IP.

### 3E. AWS S3 + CloudFront (recommended on AWS)

1. [ ] **S3** → Create bucket, e.g. `sdg-sriramachandra-edu-in` (region `ap-south-1` Mumbai). Keep **Block all public access ON**.
2. [ ] Do Part 2, then upload:
   ```bash
   aws s3 sync out/ s3://sdg-sriramachandra-edu-in/ --delete
   ```
3. [ ] **ACM (Certificate Manager)** → switch region to **us-east-1** → Request public certificate for
       `sdg.sriramachandra.edu.in` → DNS validation → add the CNAME it gives to SRIHER DNS → wait for *Issued*.
4. [ ] **CloudFront → Functions** → Create `sdg-urls`, paste `deploy/aws/cloudfront-function.js`, **Publish**.
5. [ ] **CloudFront → Create distribution**:
   - Origin: the S3 bucket, **Origin access control (OAC)** → create → copy the bucket policy it shows into S3 → Permissions.
   - Viewer protocol: **Redirect HTTP to HTTPS**. Compress objects: **Yes**.
   - Response headers policy: **SecurityHeadersPolicy** (managed).
   - Function associations → Viewer request → CloudFront Function `sdg-urls`.
   - Alternate domain name: `sdg.sriramachandra.edu.in`; certificate: the ACM one.
   - Default root object: `index.html`.
6. [ ] Distribution → **Error pages** → 403 and 404 → `/404.html`, response code 404.
7. [ ] DNS: `sdg.sriramachandra.edu.in  CNAME  <dxxxx.cloudfront.net>` (Route 53: **A alias** to the distribution).
8. [ ] After every later upload: `aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"`

### 3F. AWS Amplify Hosting (simplest on AWS, builds from GitHub)

1. [ ] Amplify console → **Create new app** → GitHub → repo `sriher-sdg`, branch `main`.
2. [ ] Build settings: it detects `amplify.yml` (already in the repo). Keep it.
3. [ ] **Environment variables** → add `SITE_URL` = `https://sdg.sriramachandra.edu.in`.
4. [ ] Deploy. Then **Hosting → Custom domains** → add `sdg.sriramachandra.edu.in`, add the DNS records it shows.
5. [ ] **Hosting → Rewrites and redirects** → 404 → `/404.html` (404); optionally `/sdg6` → `/sdg-6/` (301) for each goal.

### 3G. Azure Static Web Apps

1. [ ] Azure portal → **Static Web Apps → Create** → GitHub → repo `sriher-sdg`, branch `main`.
2. [ ] Build preset **Custom**: App location `/`, Output location `out`, App build command `npm run build:static`.
3. [ ] In the GitHub workflow Azure adds, under the build step, add `env:` → `SITE_URL: https://sdg.sriramachandra.edu.in`.
4. [ ] `staticwebapp.config.json` (in the build) gives the 404 page, `/sdg6` redirects and security headers.
5. [ ] **Custom domains** → add the sub-domain, add the CNAME it shows.

### 3H. Netlify or Cloudflare Pages

1. [ ] New site from GitHub → repo `sriher-sdg`.
2. [ ] Build command `npm run build:static`, publish/output directory `out`, Node version 22.
3. [ ] Environment variable `SITE_URL` = `https://sdg.sriramachandra.edu.in`.
4. [ ] `_headers` and `_redirects` (in the build) give headers, caching and `/sdg6` redirects; `404.html` is used by itself.
5. [ ] Add the custom domain, add the DNS record shown.

### 3I. Google Firebase Hosting

1. [ ] `npm install -g firebase-tools`, `firebase login`, `firebase use --add` (pick the project).
2. [ ] Do Part 2, then `firebase deploy --only hosting` (`firebase.json` already points at `out`).
3. [ ] Console → Hosting → **Add custom domain**, add the records shown.

### 3J. Node.js server (only if SRIHER prefers it)

1. [ ] `npm ci && npm run build`
2. [ ] `SITE_URL=https://sdg.sriramachandra.edu.in PORT=3000 npm start` (keep alive with PM2: `pm2 start npm --name sdg -- start`).
3. [ ] Put Nginx in front with HTTPS (`proxy_pass http://127.0.0.1:3000;`).

---

## Part 4 — Check the live site (10 minutes)

- [ ] **4.1** `https://sdg.sriramachandra.edu.in/` opens; `http://` redirects to `https://`.
- [ ] **4.2** Open `/sdg-3/`, `/sdg-9/`, `/sdg-17/`, `/reports/`, `/evidence/`, `/contact/`.
- [ ] **4.3** `/about` (no slash) opens About; `/sdg6` opens SDG 6.
- [ ] **4.4** `/this-does-not-exist/` shows the site's own "not found" page.
- [ ] **4.5** `/sitemap.xml` and `/robots.txt` show **sdg.sriramachandra.edu.in**, not `github.io` or `localhost`.
- [ ] **4.6** Home page → right-click **View page source** → find `rel="canonical"` → it shows the final address.
- [ ] **4.7** Reports: open a book, turn pages, download a PDF.
- [ ] **4.8** On a phone: menu, report flipbook, contact page and map.
- [ ] **4.9** https://pagespeed.web.dev → home page → no red under **SEO** or **Best practices**.
- [ ] **4.10** https://securityheaders.com → the address → grade A or B.
- [ ] **4.11** https://search.google.com/test/rich-results → a goal page → **FAQ** and **Organization** detected.

## Part 5 — Search engines (launch day)

- [ ] **5.1** Google Search Console → **Add property** → URL prefix → final address → method **HTML tag** → copy only the code in `content="..."`.
- [ ] **5.2** Put the code in, then rebuild / redeploy:
  - GitHub Pages: repo **Settings → Secrets and variables → Actions → Variables** → `GOOGLE_SITE_VERIFICATION`.
  - Amplify / Azure / Netlify / Cloudflare: environment variable `GOOGLE_SITE_VERIFICATION`.
  - Own server / S3 / IIS / Firebase: `GOOGLE_SITE_VERIFICATION=<code> SITE_URL=... npm run build:static`, upload again.
- [ ] **5.3** Search Console → **Verify** → **Sitemaps** → submit `sitemap.xml`.
- [ ] **5.4** Bing Webmaster Tools → **Import from Google Search Console** (or the same steps with `BING_SITE_VERIFICATION`).
- [ ] **5.5** Not on GitHub Pages? Tell Bing / IndexNow once (key file already in the build):
  ```bash
  curl "https://api.indexnow.org/indexnow?url=https://sdg.sriramachandra.edu.in/&key=45dd64a91513ecbf7ca872651c3b19d8"
  ```
- [ ] **5.6** Add an "SDG Impact" link on sriramachandra.edu.in (menu or footer). Biggest single help for ranking.
- [ ] **5.7** Add the link to SRIHER's Instagram / LinkedIn / Facebook bios or a post.

## Part 6 — Confirm with IQAC before launch

- [ ] **6.1** Figures flagged as not matching the evidence files exactly.
- [ ] **6.2** SDG 9: say CEFTE is the *only* GLP-accredited centre in India? (site says only "GLP accreditation").
- [ ] **6.3** SDG 9: patent figure to lead with (IQAC 109 filings vs convocation 65 patents + 71 copyrights).
- [ ] **6.4** SDG 5 Highlight 05: one photo has a "World Breastfeeding Week-2024" banner (outside July 2025 – June 2026).
- [ ] **6.5** SDG 5 Highlight 06: staff yoga photo used as a general well-being image.
- [ ] **6.6** Contact page phone numbers and registrar / VC emails are the ones to publish.
- [ ] **6.7** Campus map position in the page tags (13.0383, 80.1398): correct it in `src/lib/seo.ts` if IT has exact coordinates.

## Part 7 — Policy decisions

- [ ] **7.1** `robots.txt` **allows** search engines and AI crawlers (ChatGPT, Claude, Perplexity, Gemini) so SDG work shows in AI answers.
      To block AI crawlers, edit `src/app/robots.ts`.
- [ ] **7.2** The contact page embeds a Google Map from google.com. To remove it, edit `src/app/contact/page.tsx`.

## Part 8 — Later updates

1. Edit content (`README.md` section 5: `src/data/content.json`, `site.ts`, `stories.json`).
2. GitHub Pages / Amplify / Azure / Netlify / Cloudflare: push to `main`; it rebuilds in about 3 minutes.
3. Own server, S3, IIS, Firebase: repeat Part 2 with the **same** `SITE_URL`, upload again (S3: also invalidate CloudFront).
4. Run Part 4 quickly after each update.
5. Report PDFs and flipbook pages come from the LaTeX tools kept off GitHub; ask the site owner when the next year's report is ready.

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| Build says `SITE_URL is not set` | variable missing | add `SITE_URL=https://...` before the command |
| A check says `FAIL canonical link` | wrong `SITE_URL` / `BASE_PATH` | rebuild with the exact final address |
| Pages open but no styles or images | uploaded the `out` folder itself, or a sub-folder without `BASE_PATH` | upload the contents of `out`; rebuild with `BASE_PATH` |
| `/about` gives 404 | server not using `index.html` in folders | Apache: `.htaccess` missing; Nginx: `try_files`; S3: CloudFront function not attached |
| 403 on S3 / CloudFront | OAC bucket policy not added | copy the policy CloudFront shows into the bucket |
| Old version still showing | browser or CDN cache | Ctrl+Shift+R; CloudFront invalidation; Cloudflare purge |
| Map not showing on contact | security header blocks google.com | keep `frame-src https://www.google.com` in the host's CSP |
