export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { goalHero, goals, slugOf } from "@/data/site";
import stories from "@/data/stories.json";
import { BASE, pageUrl } from "@/lib/seo";
import books from "@/data/pdfbooks.json";
import { reportPageImages, reportPath, reports } from "@/lib/reports";

const updated = new Date("2026-12-08");
const abs = (p: string) => `${BASE}${p}`;
const page = (p: string) => pageUrl(p || "/");

export default function sitemap(): MetadataRoute.Sitemap {
  const top: [string, number, string[]][] = [
    ["", 1, ["/img/photos/campus-aerial.webp"]], ["/impact", 0.9, []], ["/evidence", 0.9, []],
    ["/campus", 0.8, ["/img/photos/w-20.webp"]], ["/learning", 0.8, ["/img/photos/w-108.webp"]],
    ["/recognition", 0.7, []], ["/stories", 0.7, stories.map((s) => s.img)], ["/reports", 0.8, []], ["/about", 0.7, []], ["/contact", 0.5, []],
  ];
  return [
    ...top.map(([p, priority, imgs]) => ({ url: page(p), lastModified: updated, changeFrequency: "monthly" as const, priority, images: imgs.map(abs) })),
    ...goals.map((g) => ({
      url: page(`/${slugOf(g.n)}`), lastModified: updated, changeFrequency: "monthly" as const, priority: 0.9,
      images: [goalHero[g.n], ...g.sections.flatMap((s) => s.photos.slice(0, 2).map((p) => p.src))].map(abs),
    })),
    // one page per Impact Report (full year and each goal)
    ...reports.map((r) => ({
      url: page(reportPath(r)), lastModified: updated, changeFrequency: "yearly" as const,
      priority: r.current ? 0.85 : 0.7,
      images: [...new Set([r.cover, ...r.sections.flatMap((x) => x.photos.map((p) => p.src)), ...reportPageImages(r)])].map(abs),
    })),
    // the downloadable Impact Report PDFs, full books and one per goal
    ...Object.values(books as Record<string, { pdf: string; goals: Record<string, { pdf: string }> }>).flatMap((b) => [
      { url: abs(b.pdf), lastModified: updated, changeFrequency: "yearly" as const, priority: 0.75 },
      ...Object.values(b.goals).map((x) => ({ url: abs(x.pdf), lastModified: updated, changeFrequency: "yearly" as const, priority: 0.65 })),
    ]),
  ];
}
