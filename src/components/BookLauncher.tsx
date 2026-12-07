"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Book = dynamic(() => import("./Book"), { ssr: false });

/** Floating "report book" button, top right. Loads the flipbook only on demand. */
export default function BookLauncher() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<number | undefined>();
  const m = path.match(/^\/sdg-(\d+)/);
  const goal = m ? Number(m[1]) : undefined;

  const launch = () => {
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
        onPointerEnter={() => import("./Book")}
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
      {open && <Book startGoal={asked ?? goal} onClose={() => setOpen(false)} />}
    </>
  );
}
