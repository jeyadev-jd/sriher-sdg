import books from "@/data/pdfbooks.json";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ReportsHub from "@/components/ReportsHub";
import { BASE } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { reportPath, reports } from "@/lib/reports";

export const metadata: Metadata = pageMeta({
  path: "/reports",
  title: "SDG Impact Reports 2023–24 to 2025–26",
  description: "Read SRIHER's SDG Impact Reports as flipbooks or download the PDFs: the 2025–26 report and the 2024–25 and 2023–24 editions, with a book for every goal.",
});

export default function ReportsPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: "SRIHER SDG Impact Reports", url: `${BASE}/reports`,
        description: "SRIHER's SDG Impact Reports 2023–24 to 2025–26, as flipbooks and PDFs, with a book for every goal.",
        hasPart: Object.values(books as Record<string, { pdf: string; label: string; pages: number }>).map((b) => ({
          "@type": "Report", name: `SRIHER SDG Impact Report ${b.label}`, encodingFormat: "application/pdf", url: `${BASE}/reports/sdg-impact-report-${b.label}`,
          numberOfPages: b.pages, inLanguage: "en", publisher: { "@type": "CollegeOrUniversity", name: "Sri Ramachandra Institute of Higher Education and Research" },
          about: "UN Sustainable Development Goals, THE Impact Rankings",
        })),
      }} />
      <PageHero
        eyebrow="SDG reports"
        title={<>Every report, <span style={{ color: "var(--sun)" }}>one place.</span></>}
        lead="Read this year's SDG report book, or open any goal's report from earlier years as a flipbook. Every report can be downloaded as a PDF."
        img="/img/photos/campus-aerial.webp"
      />
      <ReportsHub />
      <section className="section tight" aria-labelledby="rp-all">
        <div className="wrap">
          <h2 id="rp-all" className="h-md">All report pages</h2>
          <ul className="reports-index">
            {reports.map((r) => <li key={r.slug}><Link href={reportPath(r)}>{r.title}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
