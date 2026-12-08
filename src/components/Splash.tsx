"use client";

import { useEffect, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const COLORS = ["#4c9f38", "#c5192d", "#ff3a21", "#26bde2", "#fd6925", "#3f7e44", "#19486a"]; // SDG 3, 4, 5, 6, 9, 13, 17

/** Emblem loader: seven SDG-colour arcs draw in around the Sri Ramachandra emblem, then the screen lifts away. */
export function EmblemLoader({ size = 150 }: { size?: number }) {
  const r = 44, c = 2 * Math.PI * r, seg = c / 7;
  return (
    <div className="ld" style={{ width: size, height: size }}>
      <svg className="ld-ring" viewBox="0 0 100 100" aria-hidden>
        {COLORS.map((col, i) => (
          <circle key={col} cx="50" cy="50" r={r} fill="none" stroke={col} strokeWidth="4.5" strokeLinecap="round"
            strokeDasharray={`${seg - 3} ${c}`} transform={`rotate(${-90 + (360 / 7) * i} 50 50)`}
            style={{ animationDelay: `${i * 0.09}s` }} />
        ))}
      </svg>
      <span className="ld-glow" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ld-emblem" src={`${BASE}/img/sriher-emblem-hd.webp`} alt="Sri Ramachandra Institute of Higher Education and Research emblem" width={size * 0.52} height={size * 0.52} />
    </div>
  );
}

export default function Splash() {
  const [state, setState] = useState<"on" | "out" | "gone">("on");
  useEffect(() => {
    let t = 0;
    const done = () => { setState("out"); t = window.setTimeout(() => setState("gone"), 750); };
    const start = performance.now();
    // show the full draw-in (about a second) even on a fast load, then leave
    const finish = () => window.setTimeout(done, Math.max(0, 1100 - (performance.now() - start)));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = window.setTimeout(done, 4500); // never hold the page for long
    return () => { clearTimeout(cap); clearTimeout(t); };
  }, []);
  if (state === "gone") return null;
  return (
    <div className={`splash ${state === "out" ? "out" : ""}`} role="status" aria-label="Loading SRIHER SDG">
      <EmblemLoader />
      <p className="splash-t"><span>SRIHER</span> <b>SDG</b></p>
      <span className="splash-bar" aria-hidden><i /></span>
    </div>
  );
}
