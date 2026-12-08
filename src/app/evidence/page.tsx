import type { Metadata } from "next";
import { pageMeta, evidenceLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import EvidenceTable from "@/components/EvidenceTable";
import PageHero from "@/components/PageHero";
import { evidenceTotal, goals, site } from "@/data/site";

export const metadata: Metadata = pageMeta({
  path: "/evidence",
  title: `SRIHER SDG Evidence & Reports 2025–26 | ${evidenceTotal} Documents`,
  description: `All ${evidenceTotal} evidence documents behind SRIHER's SDG 3, 4, 5, 6, 9, 13 and 17 reporting for 2025–26, searchable by goal, indicator code and keyword.`,
  image: "/img/photos/17-2-web0.webp",
  keywords: ["THE Impact Rankings evidence","SDG evidence documents","sustainability reports PDF"],
});

export default function Evidence() {
  const rows = goals.flatMap((g) =>
    g.reports.map((r) => ({ goal: g.n, color: g.color, icon: g.icon, code: r.code, title: r.title, url: r.url })),
  );
  return (
    <>
      <JsonLd data={evidenceLd()} />
      <PageHero eyebrow="Evidence" h1="SRIHER SDG evidence: every claim, backed by a document" title={<>Every claim, <span style={{ color: "var(--sun)" }}>backed by a document.</span></>} lead={`${evidenceTotal} evidence documents for ${site.period}, as submitted to THE Sustainability Impact Ratings (formerly Impact Rankings).`} img="/img/photos/17-2-web0.webp" />
      <section className="section tight">
        <div className="wrap"><EvidenceTable rows={rows} /></div>
      </section>
    </>
  );
}
