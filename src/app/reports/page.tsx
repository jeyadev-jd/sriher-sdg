import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ReportsHub from "@/components/ReportsHub";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/reports",
  title: "SDG Impact Reports 2023–24 to 2025–26",
  description: "Read SRIHER's SDG Impact Reports as flipbooks or download the PDFs: the 2025–26 report and the 2024–25 and 2023–24 editions, with a book for every goal.",
});

export default function ReportsPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "SRIHER SDG Reports", description: "Current and previous SDG reports from SRIHER, as flipbooks and PDFs." }} />
      <PageHero
        eyebrow="SDG reports"
        title={<>Every report, <span style={{ color: "var(--sun)" }}>one place.</span></>}
        lead="Read this year's SDG report book, or open any goal's report from earlier years as a flipbook. Every report can be downloaded as a PDF."
        img="/img/photos/campus-aerial.webp"
      />
      <ReportsHub />
    </>
  );
}
