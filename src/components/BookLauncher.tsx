"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { site } from "@/data/site";
import { buildPdfBook, CURRENT_YEAR, pdfOf, preloadPdfBook } from "./pdfBook";

const Book = dynamic(() => import("./Book"), { ssr: false });

/** Floating "report book" button, top right. Loads the flipbook only on demand. */
export default function BookLauncher() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<number | undefined>();
  const m = path.match(/^\/sdg-(\d+)/);
  const goal = m ? Number(m[1]) : undefined;

  // the current year's published report (same book as on the Reports page)
  const book = useMemo(() => (open ? buildPdfBook(CURRENT_YEAR) : undefined), [open]);
  const launch = () => {
    preloadPdfBook(CURRENT_YEAR);
    setOpen(true);
    const el = document.documentElement;
    if (el.requestFullscreen && window.matchMedia("(min-width: 700px)").matches) {
      el.requestFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    const h = (e: Event) => {
      setAsked((e as CustomEvent<{ goal?: number }>).detail?.goal);
      launch();
    };
    window.addEventListener("open-book", h);
    return () => window.removeEventListener("open-book", h);
  });

  return (
    <>
      <button
        className="book-fab"
        onClick={() => { setAsked(undefined); launch(); }}
        onPointerEnter={() => { import("./Book"); preloadPdfBook(CURRENT_YEAR); }}
        aria-label={goal ? `Open the SDG ${goal} report book` : "Open the SDG report book"}
      >
        <span className="mini" aria-hidden>
          <span className="pg" />
          <span className="cv"><i /></span>
          <span className="pulse" />
        </span>
        <span className="txt">
          <b>{goal ? `SDG ${goal} Report Book` : "SDG Report Book"}</b>
          <small>2025 – 26 · tap to read</small>
        </span>
      </button>
      {open && book && (
        <Book book={book} startGoal={asked ?? goal} title={`SDG Impact Report · ${site.period}`} pdf={pdfOf(CURRENT_YEAR)} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
