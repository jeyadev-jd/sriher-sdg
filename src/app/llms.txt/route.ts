export const dynamic = "force-static";
import { goals, site, slugOf, tagline } from "@/data/site";
import { BASE, ORG, pageUrl } from "@/lib/seo";
import stories from "@/data/stories.json";
import { reportPath, reports } from "@/lib/reports";

/** llms.txt: a plain-text map of the site for AI assistants (llmstxt.org format). */
export function GET() {
  const body = `# SRIHER SDG Impact

> Official reporting site of ${ORG} (SRIHER), Porur, Chennai, India, on its work towards UN Sustainable Development Goals 3, 4, 5, 6, 9, 13 and 17 for the reporting period ${site.period}. Every figure links to an evidence document submitted to the Times Higher Education (THE) Sustainability Impact Ratings (formerly Impact Rankings).

Main university website: https://sriramachandra.edu

## Goals
${goals.map((g) => `- [SDG ${g.n}: ${g.name}](${pageUrl(`/${slugOf(g.n)}`)}): ${tagline[g.n]} ${g.sections.length} verified highlights, ${g.reports.length} evidence documents.`).join("\n")}

## Overview pages
- [Impact in numbers](${BASE}/impact/): headline figures for every goal
- [Sustainable campus](${BASE}/campus/): water recycling, rainwater harvesting, energy, green cover
- [Learning & research](${BASE}/learning/): open learning, lifelong learning, NSS/NCC, research
- [Recognition & partnerships](${BASE}/recognition/): accreditations, awards, MoUs
- [Evidence & reports](${BASE}/evidence/): every evidence document, searchable
- [Stories](${BASE}/stories/): 15 news stories of SDG action, each linked to its goal (NSS lake clean-ups, mammogram and oral-cancer camps, Mid Sweden and Colorado partnerships, yoga world record, incubation centre, 41st Convocation)
- [All Impact Reports](${BASE}/reports/): flipbooks and PDFs for 2025–26, 2024–25 and 2023–24
- [Contact](${BASE}/contact/): No. 1 Ramachandra Nagar, Porur, Chennai 600 116 · 044-2476 8027 · registrar@sriramachandra.edu.in
- [About](${BASE}/about/): approach and reporting method

## Impact Reports (flipbook + PDF)
${reports.map((r) => `- [${r.title}](${pageUrl(reportPath(r))}): ${r.period}, ${r.pages} pages. PDF: ${BASE}${r.pdf} · Full text (Markdown): ${BASE}/ai/report-${r.slug}.md`).join("\n")}

## Key figures (${site.period})
${site.stats.map((x) => `- ${x.value.toLocaleString("en-IN")}${x.suffix} ${x.label.toLowerCase()}`).join("\n")}

## Stories
${stories.map((x) => `- [${x.title}](${x.url}) (SDG ${x.goal})`).join("\n")}

## Markdown copies of goal pages
${goals.map((g) => `- [SDG ${g.n} (Markdown)](${BASE}/ai/${slugOf(g.n)}.md)`).join("\n")}

## Machine-readable
- [Full text for AI](${BASE}/llms-full.txt): all highlights and evidence in one file
- [Structured data (JSON)](${BASE}/sdg-data.json)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
