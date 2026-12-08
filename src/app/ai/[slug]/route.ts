export const dynamic = "force-static";
import { getGoal, goals, keywords, site, slugOf, tagline } from "@/data/site";
import { extraKeywords, targets } from "@/data/targets";
import { ORG, pageUrl } from "@/lib/seo";
import { reportBySlug, reports } from "@/lib/reports";
import { reportMd } from "@/lib/report-md";

export function generateStaticParams() {
  return [...goals.map((g) => ({ slug: `${slugOf(g.n)}.md` })), ...reports.map((r) => ({ slug: `report-${r.slug}.md` }))];
}

/** Markdown copy of each goal page (e.g. /ai/sdg-6.md) for AI crawlers and answer engines. */
export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const slug = (await ctx.params).slug;
  const rep = slug.startsWith("report-") ? reportBySlug(slug.slice(7, -3)) : undefined;
  if (rep) return new Response(reportMd(rep), { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
  const n = Number(slug.match(/^sdg-(\d+)\.md$/)?.[1]);
  const g = getGoal(n);
  if (!g) return new Response("Not found", { status: 404 });
  const md = [
    `# SDG ${g.n}: ${g.name} at ${ORG} (SRIHER)`,
    `> ${tagline[g.n]}`,
    `Reporting period: ${site.period} · Canonical page: ${pageUrl(`/${slugOf(g.n)}`)} · Main website: https://sriramachandra.edu`,
    `## Summary\n${g.intro}`,
    `## Highlights\n` + g.sections.map((s, i) => `### ${i + 1}. ${s.title}\n${s.brief}\n\nEvidence: ${s.evidence.map((e) => `[${e.code}](${e.url})`).join(", ")}`).join("\n\n"),
    `## UN targets supported\n${targets[g.n].map(([t, l]) => `- ${t}: ${l}`).join("\n")}`,
    `## Evidence documents\n${g.reports.map((r) => `- [${r.code} ${r.title}](${r.url})`).join("\n")}`,
    `## Keywords\n${[...keywords[g.n], ...extraKeywords[g.n]].join(", ")}`,
  ].join("\n\n");
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
