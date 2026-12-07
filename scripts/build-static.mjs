// Builds the site as plain files in ./out for any web server (cPanel, Apache, Nginx, IIS, GitHub Pages).
// Usage: SITE_URL=https://sdg.sriramachandra.edu.in npm run build:static
//        add BASE_PATH=/sdg if the site sits in a sub-folder.
// src/proxy.ts needs a Node.js server, so it is set aside for this build and put back afterwards.
import { execSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";

const proxy = "src/proxy.ts", parked = "src/proxy.ts.static-build";
const site = (process.env.SITE_URL || "https://sdg.sriramachandra.edu.in").replace(/\/+$/, "");
const base = (process.env.BASE_PATH || "").replace(/\/+$/, "");
if (existsSync(proxy)) renameSync(proxy, parked);
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, GITHUB_PAGES: "1", SITE_URL: site, NEXT_PUBLIC_BASE_PATH: base },
  });
  console.log(`\nDone. Upload everything inside ./out to the web root for ${site}${base}/`);
} finally {
  if (existsSync(parked)) renameSync(parked, proxy);
}
