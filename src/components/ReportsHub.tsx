"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { getGoal, goalHero, goals, site } from "@/data/site";
import { archiveFor, archiveYears, editionGoals } from "./archiveBook";
import { buildPdfBook, pdfOf, preloadPdfBook, warmPdfBooks } from "./pdfBook";
import { reportFor, reportPath } from "@/lib/reports";
import { ReportCover } from "./Book";

const Book = dynamic(() => import("./Book"), { ssr: false });
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const CURRENT = 2027;

type Edition = {
  year: number;
  title: string;
  tag: string;
  period: string;
  cover: string;
  pdf: string;
  goals: number[];
  current?: boolean;
};

const editions: Edition[] = [
  {
    year: CURRENT,
    title: "SDG Impact Report",
    tag: "Current · SDG 2027 submission",
    period: site.period,
    cover: "/img/photos/campus-aerial.webp",
    pdf: "/reports/SRIHER-SDG-Impact-Report-2025-26.pdf",
    goals: goals.map((g) => g.n),
    current: true,
  },
  ...archiveYears.map((y) => {
    const ns = editionGoals(y.year);
    return {
      year: y.year,
      title: `SDG ${y.year} Report`,
      tag: `THE Impact Rankings ${y.year}`,
      period: y.period,
      cover: archiveFor(ns[0]).find((a) => a.year === y.year)!.cover,
      pdf: `/reports/sriher-sdg-report-${y.year}.pdf`,
      goals: ns,
    };
  }),
];

/** Short summary of this year's work on a goal, cut at a sentence. */
function lead(n: number) {
  const t = getGoal(n)!.intro.replace(/\s+/g, " ").trim();
  if (t.length <= 170) return t;
  const cut = t.slice(0, 170);
  const end = cut.lastIndexOf(". ");
  return end > 80 ? cut.slice(0, end + 1) : cut.replace(/\s\S*$/, "") + "…";
}

/** /reports: three report books (this year and two earlier editions); the chosen edition's SDG books below. */
const yrLabel = (y: number | string) => { const n = Number(y); return `${n - 2}–${String(n - 1).slice(2)}`; };

export default function ReportsHub() {
  const [sel, setSel] = useState(CURRENT);
  const [open, setOpen] = useState<{ year: number; goal?: number } | null>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const ed = editions.find((e) => e.year === sel)!;

  // get the flipbook code and the first pages ready while the reader looks at the page
  useEffect(() => {
    warmPdfBooks();
    const t = setTimeout(() => { import("./Book"); }, 600);
    return () => clearTimeout(t);
  }, []);

  const book = useMemo(() => {
    if (!open) return null;
    return buildPdfBook(open.year, open.goal);
  }, [open]);

  const read = (year: number, goal?: number) => {
    setSel(year);
    preloadPdfBook(year);
    setOpen({ year, goal });
  };
  const choose = (year: number) => {
    setSel(year);
    shelf.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openEd = open ? editions.find((e) => e.year === open.year) : null;
  const openGoal = open?.goal ? getGoal(open.goal)! : null;

  return (
    <>
      <section className="section tight" aria-labelledby="rh-lib">
        <div className="wrap">
          <span className="eyebrow">Report library</span>
          <h2 id="rh-lib" className="h-md rh-lib-h">Three report books, every goal inside</h2>

          <div className="rh-books">
            {editions.map((e) => (
              <article key={e.year} className={`rh-book ${sel === e.year ? "on" : ""}`}>
                <button className="rh-mini-btn" onClick={() => read(e.year)} aria-label={`Read the ${e.title}, ${e.period}`}>
                  <span className="rh-mini">
                    <ReportCover
                      photo="/img/photos/campus-aerial.webp"
                      badge={yrLabel(e.year)}
                                            line={e.period}
                      goalNs={e.goals}
                    />
                  </span>
                  {e.current && <span className="rh-mini-tag">Current</span>}
                </button>
                <div className="rh-book-body">
                  <dl>
                    <div><dt>Evidence period</dt><dd>{e.period}</dd></div>
                    <div><dt>Goals</dt><dd>SDG {e.goals.join(", ")}</dd></div>
                  </dl>
                  <div className="arch-btns">
                    <button className="btn btn-red" onClick={() => read(e.year)}>Read book</button>
                    <a className="btn rh-ghost" href={`${BASE}${pdfOf(e.year)}`} download>PDF</a>
                  </div>
                  {reportFor(e.year) && <Link className="rh-goal-link" href={reportPath(reportFor(e.year)!)}>About this report →</Link>}
                  <button className="rh-pick" aria-pressed={sel === e.year} onClick={() => choose(e.year)}>
                    {sel === e.year ? "Showing its SDG books ↓" : "Show its SDG books ↓"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight rh-shelf" aria-labelledby="rh-sdg" ref={shelf}>
        <div className="wrap">
          <div className="rh-head">
            <div>
              <span className="eyebrow">{ed.current ? "This year" : `SDG ${ed.year} edition`}</span>
              <h2 id="rh-sdg" className="h-md">SDG books in the {ed.current ? "current report" : `SDG ${ed.year} report`}</h2>
              <p className="rh-sub">Evidence period {ed.period} · {ed.goals.length} goals</p>
            </div>
            <div className="rh-tabs" role="tablist" aria-label="Report book">
              {editions.map((e) => (
                <button key={e.year} role="tab" aria-selected={sel === e.year} className={sel === e.year ? "on" : ""} onClick={() => setSel(e.year)}>
                  <b>SDG {e.year}</b>
                  <span>{e.period}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rh-grid" role="tabpanel">
            {ed.goals.map((n) => {
              const g = getGoal(n)!;
              const r = ed.current ? null : archiveFor(n).find((a) => a.year === ed.year)!;
              const cover = r ? r.cover : goalHero[n];
              return (
                <article key={`${ed.year}-${n}`} className="rh-card" style={{ "--g": g.color } as CSSProperties}>
                  <button className="rh-cover" onClick={() => read(ed.year, n)} aria-label={`Read SDG ${n} in the ${ed.title}`}>
                    <Image src={cover} alt={`SDG ${n} ${g.name} at SRIHER, ${yrLabel(ed.year)}`} fill sizes="(max-width: 700px) 90vw, 380px" />
                    <span className="rh-cover-shade" />
                    <span className="rh-cover-ic"><Image src={g.icon} alt={`SDG ${n} icon`} width={42} height={42} /></span>
                    <span className="rh-cover-t"><b>SDG {n}</b><span>{g.name}</span></span>
                    <span className="rh-cover-yr">{yrLabel(ed.year)}</span>
                  </button>
                  <div className="rh-card-body">
                    <p>{r ? r.lead : lead(n)}</p>
                    <span className="arch-meta">
                      {r
                        ? `${r.indicators} indicators · ${r.photos} photos${r.links ? ` · ${r.links} news links` : ""}`
                        : `${g.sections.length} highlights · ${g.sections.reduce((a, s) => a + s.photos.length, 0)} photos`}
                    </span>
                    <div className="arch-btns">
                      <button className="btn btn-primary" onClick={() => read(ed.year, n)}>Read</button>
                      {pdfOf(ed.year, n) && <a className="btn btn-ghost" href={`${BASE}${pdfOf(ed.year, n)}`} download>PDF</a>}
                      {reportFor(ed.year, n) && <Link className="rh-goal-link" href={reportPath(reportFor(ed.year, n)!)}>Report page →</Link>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {book && openEd && (
        <Book
          book={book}
          title={openGoal ? `SDG ${openGoal.n} · ${openGoal.name} · Impact Report ${yrLabel(openEd.year)}` : `${openEd.title} · ${openEd.period}`}
          pdf={pdfOf(openEd.year, openGoal?.n)}
          fullscreen
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
