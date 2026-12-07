"use client";

import { useEffect } from "react";
import type { CSSProperties } from "react";
import { fitArchivePages } from "@/components/fitPages";
import { buildPages } from "@/components/Book";

/** All book pages stacked as A4 sheets, for PDF export. */
export default function PrintBook() {
  useEffect(() => {
    const run = () => fitArchivePages();
    run();
    document.fonts?.ready.then(run);
    const iv = setInterval(run, 400);
    setTimeout(() => clearInterval(iv), 5000);
  }, []);
  const { pages } = buildPages();
  return (
    <div className="print-book">
      {pages.map((d, i) => (
        <div key={d.key + i} className="print-sheet">
          <div className={`bk-face ${i % 2 === 0 ? "front" : "back"}`} style={{ position: "relative", width: "100%", height: "100%", fontSize: 794 / 24 }}>
            <div style={{ "--g": d.color } as CSSProperties} className="pg-wrap">
              {d.render(i + 1, () => {})}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
