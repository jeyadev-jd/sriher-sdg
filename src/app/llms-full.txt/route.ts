export const dynamic = "force-static";
import { goals, keywords, site, slugOf, tagline } from "@/data/site";
import { extraKeywords, targets } from "@/data/targets";
import stories from "@/data/stories.json";
import { ORG, pageUrl } from "@/lib/seo";
import { reports } from "@/lib/reports";
import { reportMd } from "@/lib/report-md";
import { campusFaqs, campusSections, climateExplainer, ratingsName } from "@/data/extra";

/** Every verified highlight, figure and evidence link as clean Markdown, so AI answers can quote and cite it. */
export function GET() {
  const parts = [
    `# ${ORG}, Sustainable Development Goals report, ${site.period}`,
    `Source: ${pageUrl("/")} · Main website: https://sriramachandra.edu`,
    site.about.join("\n\n"),
    `## Key figures\n${site.stats.map((s) => `- ${s.value.toLocaleString("en-IN")}${s.suffix} ${s.label.toLowerCase()}`).join("\n")}`,
    ...goals.map((g) =>
      [
        `## SDG ${g.n}: ${g.name}`,
        `UN target: ${tagline[g.n]}`,
        `Page: ${pageUrl(`/${slugOf(g.n)}`)}`,
        g.intro,
        ...g.sections.map((s) => `### ${s.title}\n${s.brief}\nEvidence: ${s.evidence.map((e) => `${e.code} ${e.url}`).join("; ")}`),
        `UN targets supported: ${targets[g.n].map(([t, l]) => `${t} ${l}`).join("; ")}`,
        ...(g.n === 13 ? [`### ${climateExplainer.title}\n${climateExplainer.paras.join("\n\n")}\n\n### ${climateExplainer.treeTitle}\n${climateExplainer.tree}`] : []),
        `Submitted to: ${ratingsName}`,
        `Keywords: ${[...keywords[g.n], ...extraKeywords[g.n]].join(", ")}`,
      ].join("\n\n"),
    ),
    `## Recognition\n- NAAC A++ accreditation (valid to 24.01.2028)\n- UGC Category I deemed-to-be university\n- Ministry of Education Green Champion Award\n- WHO Collaborating Centre for Occupational and Environmental Health\n- Evidence submitted to the Times Higher Education (THE) Sustainability Impact Ratings (formerly Impact Rankings)`,
    `## SRIHER's green campus (Porur, Chennai)\nPage: ${pageUrl("/campus")}\n\n${campusSections.map(([t, d]) => `### ${t}\n${d}`).join("\n\n")}\n\n### Green campus: common questions\n${campusFaqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`,
    `## Contact\nPage: ${pageUrl("/contact")}\nSri Ramachandra Institute of Higher Education and Research (SRIHER), Deemed University, No. 1 Ramachandra Nagar, Porur, Chennai 600 116, Tamil Nadu, India. Phone 044-2476 8027, 044-2476 8031 to 33. Email registrar@sriramachandra.edu.in (SDG report enquiries).`,
    `## Stories of SDG action at SRIHER\nPage: ${pageUrl("/stories")}\nNews and campus stories from Sri Ramachandra (SRIHER), Chennai, each linked to the Sustainable Development Goal it supports and to that goal's verified evidence.\n\n${stories.map((x) => { const g = goals.find((y) => y.n === x.goal); return `### ${x.title}\nGoal: SDG ${x.goal}${g ? ` ${g.name}` : ""} · Topic: ${x.tag}${x.date ? ` · Date: ${x.date}` : ""}\nRead the story: ${x.url}\nEvidence for this goal: ${pageUrl(`/${slugOf(x.goal)}`)}`; }).join("\n\n")}`,
    // every goal report of every year in full (the full-year books only repeat them)
    `# Impact Reports: full text\n\n` + reports.filter((r) => r.goal).map((r) => reportMd(r).replace(/^# /, "## ").replace(/\n### /g, "\n#### ").replace(/\n## /g, "\n### ")).join("\n\n---\n\n"),
  ];
  return new Response(parts.join("\n\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
