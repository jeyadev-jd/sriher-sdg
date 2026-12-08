import type { PageDef } from "./Book";
import books from "@/data/pdfbooks.json";
import { getGoal } from "@/data/site";

/** Flipbook pages made from the published report PDFs (page images in /reports/pages). */
type Link = { u: string; x: number; y: number; w: number; h: number };
type Man = { links?: Record<string, Link[]>; label: string; pages: number; pdf: string; dir: string; goals: Record<string, { from: number; to: number; pdf: string }> };
const M = books as Record<string, Man>;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const CURRENT_YEAR = Math.max(...Object.keys(M).map(Number));

/** load the first pages at once, then fetch the rest one by one in the background, so the book opens fast */
const started = new Set<number>();
export function preloadPdfBook(year: number) {
  const b = M[String(year)];
  if (!b || started.has(year)) return;
  started.add(year);
  const url = (k: number) => `${BASE}${b.dir}/${String(k).padStart(3, "0")}.webp`;
  const FIRST = 6;
  for (let k = 1; k <= Math.min(FIRST, b.pages); k++) { const i = new Image(); i.src = url(k); }
  let k = FIRST + 1;
  const idle = (cb: () => void) => ("requestIdleCallback" in window ? (window as Window & { requestIdleCallback: (f: () => void) => void }).requestIdleCallback(cb) : setTimeout(cb, 200));
  const next = () => {
    if (k > b.pages) return;
    const i = new Image();
    i.onload = i.onerror = () => idle(next);
    i.src = url(k++);
  };
  setTimeout(() => idle(next), 800);
}

/** on the Reports page: fetch the small previews of every book and the first pages of the current one while the reader looks */
export function warmPdfBooks() {
  const idle = (cb: () => void) => ("requestIdleCallback" in window ? (window as Window & { requestIdleCallback: (f: () => void) => void }).requestIdleCallback(cb) : setTimeout(cb, 300));
  idle(() => {
    for (const b of Object.values(M)) for (let k = 1; k <= Math.min(4, b.pages); k++) { const i = new Image(); i.src = `${BASE}${b.dir}/t/${String(k).padStart(3, "0")}.webp`; }
    const cur = M[String(CURRENT_YEAR)];
    for (let k = 1; k <= Math.min(3, cur.pages); k++) { const i = new Image(); i.src = `${BASE}${cur.dir}/${String(k).padStart(3, "0")}.webp`; }
  });
}

/** every published year, newest first, with what it holds (for the report-book menu) */
export const bookYears = Object.entries(M)
  .map(([y, b]) => ({ year: Number(y), label: b.label, goals: Object.keys(b.goals).map(Number), thumb: `${BASE}${b.dir}/t/001.webp`, goalThumb: (g: number) => (b.goals[String(g)] ? `${BASE}${b.dir}/t/${String(b.goals[String(g)].from).padStart(3, "0")}.webp` : "") }))
  .sort((a, b) => b.year - a.year);

export const pdfOf = (year: number, goal?: number) => {
  const b = M[String(year)];
  return goal ? b?.goals[String(goal)]?.pdf : b?.pdf;
};

export function buildPdfBook(year: number, goal?: number): { pages: PageDef[]; chapter: Record<number, number> } {
  const b = M[String(year)];
  const nums = goal && b.goals[String(goal)]
    ? [1, ...Array.from({ length: b.goals[String(goal)].to - b.goals[String(goal)].from + 1 }, (_, i) => b.goals[String(goal)].from + i), b.pages]
    : Array.from({ length: b.pages }, (_, i) => i + 1);
  // alt text: which goal each page belongs to, so the page images describe themselves
  const about = (k: number) => {
    const hit = Object.entries(b.goals).find(([, r]) => k >= r.from && k <= r.to);
    const g = hit ? getGoal(Number(hit[0])) : undefined;
    if (g) return `SRIHER SDG Impact Report ${b.label}, page ${k}: SDG ${g.n} ${g.name}`;
    if (k === 1) return `SRIHER SDG Impact Report ${b.label}, front cover`;
    if (k === b.pages) return `SRIHER SDG Impact Report ${b.label}, back cover`;
    return `SRIHER SDG Impact Report ${b.label}, page ${k}`;
  };
  const pages: PageDef[] = nums.map((k) => ({
    key: `${b.label}-${k}`,
    render: () => (
      <div className="pg pg-pdf" style={{ backgroundImage: `url(${BASE}${b.dir}/t/${String(k).padStart(3, "0")}.webp)` }}>
        <img src={`${BASE}${b.dir}/${String(k).padStart(3, "0")}.webp`} alt={about(k)} loading="eager" decoding="async" fetchPriority="high" draggable={false}
          onLoad={(e) => e.currentTarget.classList.add("in")} ref={(el) => { if (el?.complete && el.naturalWidth) el.classList.add("in"); }} />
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
