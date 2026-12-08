export const dynamic = "force-static";
import { goals, keywords, site, slugOf, tagline } from "@/data/site";
import { extraKeywords, targets } from "@/data/targets";
import stories from "@/data/stories.json";
import { BASE, ORG } from "@/lib/seo";
import { reports } from "@/lib/reports";
import { reportMd } from "@/lib/report-md";

/** Every verified highlight, figure and evidence link as clean Markdown, so AI answers can quote and cite it. */
export function GET() {
  const parts = [
    `# ${ORG}, Sustainable Development Goals report, ${site.period}`,
    `Source: ${BASE} · Main website: https://sriramachandra.edu`,
    site.about.join("\n\n"),
    `## Key figures\n${site.stats.map((s) => `- ${s.value.toLocaleString("en-IN")}${s.suffix} ${s.label.toLowerCase()}`).join("\n")}`,
    ...goals.map((g) =>
      [
        `## SDG ${g.n}: ${g.name}`,
        `UN target: ${tagline[g.n]}`,
        `Page: ${BASE}/${slugOf(g.n)}`,
        g.intro,
        ...g.sections.map((s) => `### ${s.title}\n${s.brief}\nEvidence: ${s.evidence.map((e) => `${e.code} ${e.url}`).join("; ")}`),
        `UN targets supported: ${targets[g.n].map(([t, l]) => `${t} ${l}`).join("; ")}`,
        `Keywords: ${[...keywords[g.n], ...extraKeywords[g.n]].join(", ")}`,
      ].join("\n\n"),
    ),
    `## Recognition\n- NAAC A++ accreditation (valid to 24.01.2028)\n- UGC Category I deemed-to-be university\n- Ministry of Education Green Champion Award\n- WHO Collaborating Centre for Occupational and Environmental Health\n- Evidence submitted to the Times Higher Education Impact Rankings`,
    `## Stories\n${stories.map((x) => `- ${x.title} (SDG ${x.goal}): ${x.url}`).join("\n")}`,
    // every goal report of every year in full (the full-year books only repeat them)
    `# Impact Reports: full text\n\n` + reports.filter((r) => r.goal).map((r) => reportMd(r).replace(/^# /, "## ").replace(/\n### /g, "\n#### ").replace(/\n## /g, "\n### ")).join("\n\n---\n\n"),
  ];
  return new Response(parts.join("\n\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
