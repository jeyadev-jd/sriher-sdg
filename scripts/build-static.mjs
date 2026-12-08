// Builds the site as plain files in ./out for any web server (cPanel, Apache, Nginx, IIS, GitHub Pages).
// Usage: SITE_URL=https://sdg.sriramachandra.edu.in npm run build:static
//        add BASE_PATH=/sdg if the site sits in a sub-folder.
// src/proxy.ts needs a Node.js server, so it is set aside for this build and put back afterwards.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, renameSync } from "node:fs";

const proxy = "src/proxy.ts", parked = "src/proxy.ts.static-build";
if (!process.env.SITE_URL) {
  console.error("\nSITE_URL is not set. Set it to the address visitors will use, for example:\n  SITE_URL=https://sdg.sriramachandra.edu.in npm run build:static\n(see DEPLOY-CHECKLIST.md)\n");
  process.exit(1);
}
const site = process.env.SITE_URL.replace(/\/+$/, "");
if (!/^https:\/\/[^/]+$/.test(site)) {
  console.error(`\nSITE_URL must be https://host with no path (got "${process.env.SITE_URL}"). Put a sub-folder in BASE_PATH instead.\n`);
  process.exit(1);
}
const base = (process.env.BASE_PATH || "").replace(/\/+$/, "");
if (existsSync(proxy)) renameSync(proxy, parked);
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, GITHUB_PAGES: "1", SITE_URL: site + base, NEXT_PUBLIC_BASE_PATH: base },
  });
  // check the build points at the right address before anyone uploads it
  const want = `${site}${base}`;
  const checks = [
    ["home page", existsSync("out/index.html")],
    ["404 page", existsSync("out/404.html")],
    [".htaccess", existsSync("out/.htaccess")],
    ["canonical link", existsSync("out/index.html") && readFileSync("out/index.html", "utf8").includes(`rel="canonical" href="${want}`)],
    ["sitemap address", existsSync("out/sitemap.xml") && readFileSync("out/sitemap.xml", "utf8").includes(`<loc>${want}`)],
    ["robots.txt sitemap line", existsSync("out/robots.txt") && readFileSync("out/robots.txt", "utf8").includes(`Sitemap: ${want}/sitemap.xml`)],
  ];
  const bad = checks.filter(([, ok]) => !ok);
  for (const [name, ok] of checks) console.log(`${ok ? "OK  " : "FAIL"} ${name}`);
  if (bad.length) { console.error("\nBuild finished but the checks above failed. Do not upload."); process.exitCode = 1; }
  else console.log(`\nDone. Upload everything inside ./out (including .htaccess) to the web root for ${want}/`);
} finally {
  if (existsSync(parked)) renameSync(parked, proxy);
}
