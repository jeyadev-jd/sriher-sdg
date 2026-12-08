"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

type Row = { goal: number; color: string; icon: string; code: string; title: string; url: string };

export default function EvidenceTable({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [g, setG] = useState(0);
  // ?q=water&goal=6 from a search result or a shared link pre-fills the view
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const v = p.get("q"), n = Number(p.get("goal"));
    const t = setTimeout(() => { if (v) setQ(v.slice(0, 80)); if (n) setG(n); }, 0);
    return () => clearTimeout(t);
  }, []);
  // keep the address bar in step so a filtered view can be shared
  useEffect(() => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (g) p.set("goal", String(g));
    const qs = p.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }, [q, g]);
  const goalsList = useMemo(() => [...new Map(rows.map((r) => [r.goal, r])).values()], [rows]);
  const unique = useMemo(() => new Set(rows.map((r) => r.url)).size, [rows]);
  const match = (r: Row) => !q || (r.code + " " + r.title).toLowerCase().includes(q.toLowerCase());
  const groups = goalsList
    .filter((x) => !g || x.goal === g)
    .map((x) => ({ goal: x, items: rows.filter((r) => r.goal === x.goal && match(r)) }))
    .filter((x) => x.items.length > 0);
  return (
    <div>
      <div className="ev-tools">
        <input type="search" placeholder="Search evidence: e.g. water, MoU, 3.3.2" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search evidence" />
        <div className="ev-chips" role="tablist">
          <button role="tab" aria-selected={g === 0} onClick={() => setG(0)}>All · {unique}</button>
          {goalsList.map((r) => (
            <button key={r.goal} role="tab" aria-selected={g === r.goal} onClick={() => setG(r.goal)} style={{ "--g": r.color } as CSSProperties}>
              <Image src={r.icon} alt={`SDG ${r.goal} icon`} width={20} height={20} /> SDG {r.goal} · {rows.filter((x) => x.goal === r.goal).length}
            </button>
          ))}
        </div>
      </div>
      {groups.map(({ goal, items }) => (
        <section key={goal.goal} className="ev-group" aria-labelledby={`ev-${goal.goal}`}>
          <h2 id={`ev-${goal.goal}`} className="h-sm ev-h" style={{ "--g": goal.color } as CSSProperties}>
            <Image src={goal.icon} alt="" width={28} height={28} /> SDG {goal.goal} evidence <small>({items.length} document{items.length === 1 ? "" : "s"})</small>
          </h2>
          <div className="reports">
            {items.map((r) => (
              <a key={r.goal + r.code + r.url} className="report" href={r.url} target="_blank" rel="noopener noreferrer" style={{ "--g": r.color } as CSSProperties}>
                <span className="pdf">PDF</span>
                <span><b>SDG {r.goal} · {r.code}</b><span>{r.title}</span></span>
              </a>
            ))}
          </div>
        </section>
      ))}
      {groups.length === 0 && <p className="lead">No evidence matches “{q}”.</p>}
    </div>
  );
}
