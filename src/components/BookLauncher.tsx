"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { getGoal, site } from "@/data/site";
import { bookYears, buildPdfBook, CURRENT_YEAR, pdfOf, preloadPdfBook } from "./pdfBook";

const Book = dynamic(() => import("./Book"), { ssr: false });

/**
 * Floating "report book" button, top right. A click drops down this year's report and the
 * earlier years' (for the goal on a goal page); picking one opens it as a flipbook.
 */
export default function BookLauncher() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  // phones: on the home page keep the floating button out of the hero (it covered the goal icons)
  const [past, setPast] = useState(true);
  useEffect(() => {
    if (path !== "/") return;
    const on = () => setPast(window.innerWidth > 700 || window.scrollY > window.innerHeight * 0.7);
    const t = setTimeout(on, 0);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { clearTimeout(t); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [path]);
  const [open, setOpen] = useState<{ year: number; goal?: number; jump?: number } | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const m = path.match(/^\/sdg-(\d+)/);
  const goal = m ? Number(m[1]) : undefined;
  const g = goal ? getGoal(goal) : undefined;

  // which books to offer: this goal's report in each year it was reported, or the full report of each year
  const items = bookYears
    .filter((y) => !goal || y.goals.includes(goal))
    .map((y) => ({
      year: y.year,
      current: y.year === CURRENT_YEAR,
      title: goal ? `SDG ${goal} Impact Report` : "SDG Impact Report",
      label: y.label,
      thumb: goal ? y.goalThumb(goal) : y.thumb,
      period: y.year === CURRENT_YEAR ? site.period : `July 20${y.label.slice(2, 4)} – June 20${y.label.slice(5)}`,
    }));

  const book = useMemo(() => {
    if (!open) return undefined;
    // current year: the whole book, opened at the goal; earlier years: that goal's own book
    return open.year === CURRENT_YEAR ? buildPdfBook(CURRENT_YEAR) : buildPdfBook(open.year, open.goal);
  }, [open]);

  // desktop: hovering the button (or the list) opens the menu; leaving closes it after a short pause
  const hoverT = useRef(0);
  const hoverIn = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || items.length < 2) return;
    clearTimeout(hoverT.current);
    setMenu(true);
  };
  const hoverOut = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverT.current);
    hoverT.current = window.setTimeout(() => setMenu(false), 280);
  };

  const read = (year: number, jump?: number) => {
    clearTimeout(hoverT.current);
    preloadPdfBook(year);
    setMenu(false);
    setOpen({ year, goal, jump });
    const el = document.documentElement;
    if (el.requestFullscreen && window.matchMedia("(min-width: 700px)").matches) el.requestFullscreen().catch(() => {});
  };

  // other buttons on the site ask for the current book directly
  useEffect(() => {
    const h = (e: Event) => read(CURRENT_YEAR, (e as CustomEvent<{ goal?: number }>).detail?.goal ?? goal);
    window.addEventListener("open-book", h);
    return () => window.removeEventListener("open-book", h);
  });

  // close the menu on outside click, Escape or page change
  useEffect(() => {
    if (!menu) return;
    const out = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setMenu(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", esc); };
  }, [menu]);
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) { setLastPath(path); setMenu(false); }

  const title = open
    ? open.year === CURRENT_YEAR ? `SDG Impact Report · ${site.period}` : `${g ? `SDG ${g.n} · ${g.name} · ` : ""}Impact Report ${items.find((i) => i.year === open.year)?.label ?? ""}`
    : "";

  return (
    <>
      <div className={`book-dd ${menu ? "on" : ""} ${path === "/" && !past ? "away" : ""}`} ref={wrap} onPointerEnter={hoverIn} onPointerLeave={hoverOut} style={g ? ({ "--g": g.color } as CSSProperties) : undefined}>
        <button
          className="book-fab"
          onClick={(e) => (items.length === 1 ? read(items[0].year, goal) : e.detail === 0 || !window.matchMedia("(hover: hover)").matches ? setMenu((v) => !v) : setMenu(true))}
          onPointerEnter={() => { import("./Book"); preloadPdfBook(CURRENT_YEAR); }}
          aria-expanded={items.length > 1 ? menu : undefined}
          aria-haspopup={items.length > 1 ? "menu" : undefined}
          aria-label={goal ? `SDG ${goal} report books: choose a year` : "SDG report books: choose a year"}
        >
          <span className="mini" aria-hidden>
            <span className="pg" />
            <span className="cv"><i /></span>
            <span className="pulse" />
          </span>
          <span className="txt">
            <b>{goal ? `SDG ${goal} Report Book` : "SDG Report Book"}</b>
            <small>{items.length > 1 ? `${items.length} years · tap to choose` : `${items[0]?.label ?? ""} · tap to read`}</small>
          </span>
          {items.length > 1 && <span className="book-chev" aria-hidden>▾</span>}
        </button>
        <div className="book-menu" role="menu" aria-hidden={!menu}>
          {items.map((it, i) => (
            <button
              key={it.year}
              role="menuitem"
              tabIndex={menu ? 0 : -1}
              className="book-item"
              style={{ "--i": i } as CSSProperties}
              onClick={() => read(it.year, goal)}
              onPointerEnter={() => preloadPdfBook(it.year)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.thumb} alt={`${it.title} cover`} width={34} height={48} loading="lazy" />
              <span>
                <b>{it.title} {it.label}</b>
                <small>{it.period}</small>
              </span>
              {it.current && <em>Current</em>}
            </button>
          ))}
        </div>
      </div>
      {open && book && (
        <Book book={book} startGoal={open.year === CURRENT_YEAR ? open.jump : undefined} title={title} pdf={pdfOf(open.year, open.year === CURRENT_YEAR ? undefined : open.goal)} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
