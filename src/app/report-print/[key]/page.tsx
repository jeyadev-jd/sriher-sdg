import type { Metadata } from "next";
import { notFound } from "next/navigation";
import archive from "@/data/archive.json";
import PrintArchive from "./PrintArchive";

export const metadata: Metadata = { title: "Previous report (print)", robots: { index: false, follow: false } };
export const dynamicParams = false;

const keys = [
  ...Object.entries(archive.reports).flatMap(([y, gs]) => Object.keys(gs).map((g) => `sdg-${g}-${y}`)),
  ...Object.keys(archive.reports).map((y) => `edition-${y}`),
];

export function generateStaticParams() {
  return keys.map((key) => ({ key }));
}

export default async function Page({ params }: PageProps<"/report-print/[key]">) {
  const { key } = await params;
  if (!keys.includes(key)) notFound();
  const e = key.match(/^edition-(\d{4})$/);
  if (e) return <PrintArchive year={Number(e[1])} />;
  const m = key.match(/^sdg-(\d+)-(\d{4})$/)!;
  return <PrintArchive goal={Number(m[1])} year={Number(m[2])} />;
}
