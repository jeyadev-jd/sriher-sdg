import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GOALS = new Set(["3", "4", "5", "6", "9", "13", "17"]);

/** Real 404 status for unknown pages; /sdg6 and /SDG-6 style links redirect to /sdg-6. */
export function proxy(req: NextRequest) {
  // pages are served with a trailing slash; match on the address without it
  const path = req.nextUrl.pathname.length > 1 ? req.nextUrl.pathname.replace(/\/$/, "") : "/";
  if (["/", "/about", "/impact", "/evidence", "/campus", "/learning", "/recognition", "/stories", "/reports", "/contact", "/book-print"].includes(path)) return NextResponse.next();
  if (/^\/reports\/sdg-(\d+-)?impact-report-\d{4}-\d{2}$/.test(path)) return NextResponse.next();
  if (/^\/report-print\/(sdg-\d+|edition)-\d{4}$/.test(path)) return NextResponse.next();
  const m = path.match(/^\/sdg-?(\d+)\/?$/i);
  if (m && GOALS.has(m[1])) {
    const canonical = `/sdg-${m[1]}`;
    return path === canonical ? NextResponse.next() : NextResponse.redirect(new URL(`${canonical}/`, req.url), 308);
  }
  return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
}

export const config = {
  matcher: ["/((?!_next/|img/|favicon|robots.txt|sitemap.xml|llms.txt|llms-full.txt|ai/|manifest.webmanifest|opengraph-image|sdg-data.json|.*\\.pdf|reports/pages/).*)"],
};
