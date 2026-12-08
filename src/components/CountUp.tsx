"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up any figure string like "53.4%", "3,000 KLD", "CAD 44,000" or "10,900+" when it scrolls into view. */
export default function CountUp({ text, className }: { text: string; className?: string }) {
  const m = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const dec = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const grouped = m ? m[2].includes(",") : false;
  const [v, setV] = useState(target);
  const ok = !!m;

  useEffect(() => {
    const el = ref.current;
    if (!el || !ok) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setV(0);
      const t0 = performance.now();
      const dur = 1800;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setV(target * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, ok]);

  if (!m) return <span className={className}>{text}</span>;
  const num = v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: grouped });
  return (
    <span ref={ref} className={className} aria-label={text}>
      {m[1]}{num}{m[3]}
    </span>
  );
}
