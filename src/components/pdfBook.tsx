import type { PageDef } from "./Book";
import books from "@/data/pdfbooks.json";

/** Flipbook pages made from the published report PDFs (page images in /reports/pages). */
type Link = { u: string; x: number; y: number; w: number; h: number };
type Man = { links?: Record<string, Link[]>; label: string; pages: number; pdf: string; dir: string; goals: Record<string, { from: number; to: number; pdf: string }> };
const M = books as Record<string, Man>;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const CURRENT_YEAR = Math.max(...Object.keys(M).map(Number));

/** fetch every page image of a book up front, so pages are ready before they turn */
export function preloadPdfBook(year: number) {
  const b = M[String(year)];
  if (!b) return;
  for (let k = 1; k <= b.pages; k++) { const i = new Image(); i.decoding = "async"; i.src = `${BASE}${b.dir}/${String(k).padStart(3, "0")}.webp`; }
}

export const pdfOf = (year: number, goal?: number) => {
  const b = M[String(year)];
  return goal ? b?.goals[String(goal)]?.pdf : b?.pdf;
};

export function buildPdfBook(year: number, goal?: number): { pages: PageDef[]; chapter: Record<number, number> } {
  const b = M[String(year)];
  const nums = goal && b.goals[String(goal)]
    ? [1, ...Array.from({ length: b.goals[String(goal)].to - b.goals[String(goal)].from + 1 }, (_, i) => b.goals[String(goal)].from + i), b.pages]
    : Array.from({ length: b.pages }, (_, i) => i + 1);
  const pages: PageDef[] = nums.map((k) => ({
    key: `${b.label}-${k}`,
    render: () => (
      <div className="pg pg-pdf">
        <img src={`${BASE}${b.dir}/${String(k).padStart(3, "0")}.webp`} alt={`${b.label} report, page ${k}`} loading="eager" decoding="async" draggable={false} />
        {(b.links?.[String(k)] ?? []).map((l, i) => (
          <a key={i} className="pg-link" href={l.u} target="_blank" rel="noopener noreferrer" title={l.u}
            style={{ left: `${l.x - 0.5}%`, top: `${l.y - 0.6}%`, width: `${l.w + 1}%`, height: `${l.h + 1.2}%` }}
            onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()} />
        ))}
      </div>
    ),
  }));
  const chapter: Record<number, number> = {};
  // goal shortcuts only in the current report
  if (!goal && year === CURRENT_YEAR) for (const [g, r] of Object.entries(b.goals)) chapter[Number(g)] = r.from - 1;
  return { pages, chapter };
}
