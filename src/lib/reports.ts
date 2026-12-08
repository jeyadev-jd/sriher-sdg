import books from "@/data/pdfbooks.json";
import archive from "@/data/archive.json";
import { getGoal, site } from "@/data/site";

/** Every published Impact Report (full year books and one per goal), each with its own crawlable page. */
type Book = { label: string; pages: number; pdf: string; dir: string; goals: Record<string, { from: number; to: number; pdf: string }> };
type ArchItem = { code: string; title: string; text?: string; photos?: string[]; sources?: { label: string; url: string }[] };
type Arch = { years: { year: number; period: string }[]; reports: Record<string, Record<string, { lead: string; items: ArchItem[]; cover: string }>> };

const B = books as Record<string, Book>;
const A = archive as unknown as Arch;
export const CURRENT = Math.max(...Object.keys(B).map(Number));

export type Report = {
  slug: string; year: number; label: string; period: string; current: boolean;
  goal?: number; pdf: string; pages: number; firstPage: number; cover: string; thumbs: string[];
  title: string; summary: string; highlights: { code: string; title: string }[];
  /** full write-up of every highlight, with photo captions: the report's text as readable HTML */
  sections: { code: string; title: string; text: string; photos: { src: string; alt: string }[]; news: { label: string; url: string }[] }[];
};

const periodOf = (year: number) => (year === CURRENT ? site.period : A.years.find((y) => y.year === year)?.period ?? "");
const page = (b: Book, k: number, small = false) => `${b.dir}${small ? "/t" : ""}/${String(k).padStart(3, "0")}.webp`;

function goalHighlights(year: number, n: number) {
  if (year === CURRENT) {
    const g = getGoal(n)!;
    return g.sections.map((s, i) => ({ code: s.evidence?.find((e) => /^\d+\.\d+\.\d+$/.test(e.code ?? ""))?.code ?? `Highlight ${String(i + 1).padStart(2, "0")}`, title: s.title }));
  }
  return (A.reports[String(year)]?.[String(n)]?.items ?? []).map((it) => ({ code: it.code, title: it.title }));
}

function goalSections(year: number, n: number): Report["sections"] {
  const g = getGoal(n)!;
  if (year === CURRENT) {
    return g.sections.map((sec, i) => {
      const code = sec.evidence?.find((e) => /^\d+\.\d+\.\d+$/.test(e.code ?? ""))?.code ?? `Highlight ${String(i + 1).padStart(2, "0")}`;
      return {
        code, title: sec.title, text: sec.brief,
        photos: sec.photos.map((p) => ({ src: p.src, alt: p.label || `${sec.title}, SDG ${n} at SRIHER` })),
        news: [],
      };
    });
  }
  const period = periodOf(year);
  return (A.reports[String(year)]?.[String(n)]?.items ?? []).map((it) => ({
    code: it.code, title: it.title, text: it.text ?? "",
    photos: (it.photos ?? []).map((src, k) => ({ src, alt: `${it.title}: SDG ${n} ${g.name} at SRIHER, ${period}${k ? ` (photo ${k + 1})` : ""}` })),
    news: (it.sources ?? []).map((x) => ({ label: x.label, url: x.url })),
  }));
}

function goalSummary(year: number, n: number) {
  const g = getGoal(n)!;
  if (year === CURRENT) return g.intro;
  const lead = A.reports[String(year)]?.[String(n)]?.lead ?? "";
  return `${lead} This report sets out what SRIHER, Chennai submitted to THE Impact Rankings for SDG ${n} (${g.name}) for ${periodOf(year)}.`.trim();
}

export const reports: Report[] = Object.entries(B)
  .sort(([a], [b]) => Number(b) - Number(a))
  .flatMap(([y, b]) => {
    const year = Number(y), period = periodOf(year), current = year === CURRENT;
    const goalNs = Object.keys(b.goals).map(Number).sort((p, q) => p - q);
    const full: Report = {
      slug: `sdg-impact-report-${b.label}`, year, label: b.label, period, current,
      pdf: b.pdf, pages: b.pages, firstPage: 1, cover: page(b, 1),
      thumbs: [2, 3, Math.ceil(b.pages / 2), b.pages - 1].map((k) => page(b, k, true)),
      title: `SRIHER SDG Impact Report ${b.label}`,
      summary: `Sri Ramachandra Institute of Higher Education and Research (SRIHER), Chennai: the SDG Impact Report for ${period}, covering ${goalNs.map((n) => `SDG ${n} ${getGoal(n)!.name}`).join(", ")}, as submitted to THE Impact Rankings.`,
      highlights: goalNs.map((n) => ({ code: `SDG ${n}`, title: getGoal(n)!.name })),
      sections: goalNs.map((n) => ({ code: `SDG ${n}`, title: getGoal(n)!.name, text: goalSummary(year, n), photos: [], news: [] })),
    };
    const perGoal: Report[] = goalNs.map((n) => {
      const r = b.goals[String(n)], g = getGoal(n)!;
      return {
        slug: `sdg-${n}-impact-report-${b.label}`, year, label: b.label, period, current, goal: n,
        pdf: r.pdf, pages: r.to - r.from + 1, firstPage: r.from, cover: page(b, r.from),
        thumbs: Array.from({ length: Math.min(4, r.to - r.from) }, (_, i) => page(b, r.from + 1 + i, true)),
        title: `SDG ${n} ${g.name} Impact Report ${b.label}`,
        summary: goalSummary(year, n), highlights: goalHighlights(year, n), sections: goalSections(year, n),
      };
    });
    return [full, ...perGoal];
  });

/** the full-size page images of a report (its flipbook pages) */
export const reportPageImages = (r: Report) => {
  const b = B[String(r.year)];
  return Array.from({ length: r.pages }, (_, i) => page(b, r.firstPage + i));
};
export const reportBySlug = (slug: string) => reports.find((r) => r.slug === slug);
export const reportPath = (r: Report) => `/reports/${r.slug}`;
export const reportFor = (year: number, goal?: number) => reports.find((r) => r.year === year && r.goal === goal);
