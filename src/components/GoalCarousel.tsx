"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Item = { n: number; name: string; short: string; icon: string; color: string };

/**
 * Goal carousel on native scroll-snap, 3 cards in view on desktop. Arrows and the goal
 * buttons move the highlight one goal at a time (3 → 4 → … → 17 → 3); the cards scroll only
 * so the chosen goal leads. Auto-advances every 5s.
 */
export default function GoalCarousel({ children, items, label }: { children: ReactNode; items: Item[]; label: string }) {
  const count = items.length;
  const track = useRef<HTMLDivElement>(null);
  const pills = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const target = useRef(0);
  const settle = useRef(0);
  const paused = useRef(false);
  const touched = useRef(0);

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  /** slide so card i leads (the browser clamps at the end, so 13 and 17 just get highlighted) */
  const reveal = (i: number, smooth: boolean) => {
    const el = track.current, c = cards()[i];
    if (!el || !c) return;
    const cr = c.getBoundingClientRect(), er = el.getBoundingClientRect();
    el.scrollTo({ left: el.scrollLeft + (cr.left - er.left) - 8, behavior: smooth ? "smooth" : "auto" });
  };

  const goTo = useCallback((i: number, smooth = true) => {
    const k = ((i % count) + count) % count;
    target.current = k;
    setCurrent(k);
    reveal(k, smooth);
  }, [count]);

  const step = useCallback((d: number) => goTo(target.current + d), [goTo]);

  // keep the chosen goal in view after a resize
  useEffect(() => {
    const onResize = () => reveal(target.current, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [goTo]);

  // if the visitor swipes the chosen goal out of view, highlight the first card in view
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      clearTimeout(settle.current);
      settle.current = window.setTimeout(() => {
        const er = el.getBoundingClientRect();
        const shown = cards().flatMap((c, i) => {
          const r = c.getBoundingClientRect();
          return r.left >= er.left - 2 && r.right <= er.right + 2 ? [i] : [];
        });
        if (shown.length && !shown.includes(target.current)) {
          target.current = shown[0];
          setCurrent(shown[0]);
        }
      }, 160);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); clearTimeout(settle.current); };
  }, []);

  // mark the matching card, and keep its button in view when the button row scrolls (phones)
  useEffect(() => {
    cards().forEach((c, i) => c.classList.toggle("is-current", i === current));
    const row = pills.current, p = row?.children[current] as HTMLElement | undefined;
    if (row && p && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: p.offsetLeft - row.offsetLeft - (row.clientWidth - p.clientWidth) / 2, behavior: "smooth" });
    }
  }, [current]);

  // auto-advance every 5s; pauses while the mouse is over it and for 8s after a click or swipe
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && Date.now() - touched.current > 8000 && document.visibilityState === "visible") step(1);
    }, 5000);
    return () => clearInterval(id);
  }, [step]);

  const user = (fn: () => void) => () => { touched.current = Date.now(); fn(); };
  const arrow = (d: string) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
  );

  return (
    <div
      className="gcar"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onPointerDown={() => (touched.current = Date.now())}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); touched.current = Date.now(); step(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); touched.current = Date.now(); step(-1); }
      }}
    >
      <div className="gcar-pills" ref={pills} role="group" aria-label="Jump to a goal">
        {items.map((it, i) => (
          <button
            key={it.n}
            className={i === current ? "on" : ""}
            style={{ "--g": it.color } as CSSProperties}
            onClick={user(() => goTo(i))}
            aria-label={`Show SDG ${it.n}: ${it.name}`}
            aria-pressed={i === current}
          >
            <Image src={it.icon} alt={`SDG ${it.n} icon`} width={26} height={26} />
            <span><b>SDG {it.n}</b> {it.short}</span>
          </button>
        ))}
      </div>

      <div className="gcar-stage">
        <button className="gcar-btn l" onClick={user(() => step(-1))} aria-label="Previous goal">{arrow("M15 18l-6-6 6-6")}</button>
        <div
          className="gcar-track"
          ref={track}
          onWheel={() => (touched.current = Date.now())}
          onMouseOver={(e) => {
            // the card under the pointer becomes the highlighted goal
            const i = cards().findIndex((c) => c.contains(e.target as Node));
            if (i >= 0 && i !== target.current) { target.current = i; setCurrent(i); }
          }}
        >
          {children}
        </div>
        <button className="gcar-btn r" onClick={user(() => step(1))} aria-label="Next goal">{arrow("M9 18l6-6-6-6")}</button>
      </div>
    </div>
  );
}
