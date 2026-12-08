export const dynamic = "force-static";
import { goals, site, slugOf } from "@/data/site";
import { BASE, ORG, pageUrl } from "@/lib/seo";

/** Open structured data of all goals, highlights and evidence links. */
export function GET() {
  return Response.json(
    {
      organisation: ORG, period: site.period, source: BASE, stats: site.stats,
      goals: goals.map((g) => ({
        sdg: g.n, name: g.name, url: pageUrl(`/${slugOf(g.n)}`), summary: g.intro,
        highlights: g.sections.map((s) => ({ title: s.title, summary: s.brief, evidence: s.evidence })),
        evidence: g.reports,
      })),
    },
    { headers: { "Cache-Control": "public, max-age=86400" } },
  );
}
