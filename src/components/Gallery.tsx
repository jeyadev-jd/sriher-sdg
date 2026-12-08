"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Photo } from "@/data/site";
import dims from "@/data/dims.json";

const ratio = (src: string) => {
  const d = (dims as Record<string, number[]>)[src.split("/").pop() ?? ""];
  return d ? d[0] / d[1] : 4 / 3;
};

/** Photo mosaic for a highlight; tap any photo to open a full-screen lightbox. */
export default function Gallery({ photos, className = "" }: { photos: Photo[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = photos.length;
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    const ov = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = ov;
    };
  }, [open, step]);

  let sx = 0;
  return (
    <>
      <div className={`gal-j ${className}`}>
        {[[0], [1, 2], [3, 4]].map((row) => row.filter((i) => i < Math.min(n, 5))).filter((row) => row.length).map((row) => (
          <div className="gal-row" key={row[0]}>
            {row.map((i) => {
              const p = photos[i];
              const r = ratio(p.src);
              return (
                <button key={p.src} className="gal-item" style={{ flex: `${r} 1 0`, aspectRatio: String(r) }} onClick={() => setOpen(i)} aria-label={`View photo: ${p.label}`}>
                  <Image src={p.src} alt={p.alt ?? p.label} fill sizes={i === 0 ? "(max-width: 760px) 92vw, 40vw" : "(max-width: 760px) 46vw, 20vw"} />
                  {i === 4 && n > 5 && <span className="gal-more">+{n - 5}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {open !== null && createPortal(
        // rendered on <body> so sticky or animated columns can't trap the full-screen viewer
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setOpen(null)}
          onPointerDown={(e) => (sx = e.clientX)}
          onPointerUp={(e) => {
            const dx = e.clientX - sx;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <figure onClick={(e) => e.stopPropagation()} key={open}>
            <Image src={photos[open].src} alt={photos[open].alt ?? photos[open].label} fill sizes="100vw" quality={85} />
          </figure>
          <p className="lb-cap" onClick={(e) => e.stopPropagation()}>
            {photos[open].label} <span>{open + 1} / {n}</span>
          </p>
          {n > 1 && (
            <>
              <button className="lb-nav l" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
              <button className="lb-nav r" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
            </>
          )}
          <button className="lb-x" onClick={() => setOpen(null)} aria-label="Close">✕</button>
        </div>,
        document.body,
      )}
    </>
  );
}
