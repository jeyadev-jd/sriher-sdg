import { BASE, ORG, pageUrl } from "@/lib/seo";
import { reportPath, type Report } from "@/lib/reports";

/** Markdown copy of one Impact Report (e.g. /ai/report-sdg-4-impact-report-2025-26.md): full text, figures as written, PDF link. */
export function reportMd(r: Report) {
  const lines = [
    `# ${r.title}`,
    `> ${r.summary}`,
    `Publisher: ${ORG} (SRIHER), Chennai, India · Evidence period: ${r.period} · Pages: ${r.pages}`,
    `Report page: ${pageUrl(reportPath(r))}`,
    `PDF: ${BASE}${r.pdf}`,
    `Submitted to: Times Higher Education (THE) Sustainability Impact Ratings (formerly Impact Rankings)`,
    `## Contents\n${r.highlights.map((h) => `- ${h.code}: ${h.title}`).join("\n")}`,
    `## Full text\n` + r.sections.map((x) => [
      `### ${x.code}: ${x.title}`,
      x.text,
      x.photos.length ? `Photos:\n${x.photos.map((p) => `- ${p.alt} (${BASE}${p.src})`).join("\n")}` : "",
      x.news.length ? `News:\n${x.news.map((n) => `- [${n.label}](${n.url})`).join("\n")}` : "",
    ].filter(Boolean).join("\n\n")).join("\n\n"),
  ];
  return lines.join("\n\n");
}
