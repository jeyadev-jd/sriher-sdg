"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { buildPdfBook, preloadPdfBook } from "./pdfBook";

const Book = dynamic(() => import("./Book"), { ssr: false });
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Read / Download buttons for one report page: opens the same flipbook as the Reports page. */
export default function ReportReader({ year, goal, title, pdf }: { year: number; goal?: number; title: string; pdf: string }) {
  const [open, setOpen] = useState(false);
  const book = useMemo(() => (open ? buildPdfBook(year, goal) : null), [open, year, goal]);
  return (
    <>
      <div className="arch-btns rp-btns">
        <button className="btn btn-red" onClick={() => { preloadPdfBook(year); setOpen(true); }} onPointerEnter={() => { import("./Book"); preloadPdfBook(year); }}>
          Read as flipbook
        </button>
        <a className="btn btn-ghost" href={`${BASE}${pdf}`} download>Download PDF</a>
      </div>
      {book && <Book book={book} title={title} pdf={pdf} fullscreen onClose={() => setOpen(false)} />}
    </>
  );
}
