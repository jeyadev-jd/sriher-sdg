"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

type Row = { goal: number; color: string; icon: string; code: string; title: string; url: string };

export default function EvidenceTable({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [g, setG] = useState(0);
  // ?q=water from a search result or a shared link pre-fills the search
  useEffect(() => { const v = new URLSearchParams(location.search).get("q"); if (v) setQ(v.slice(0, 80)); }, []);
  const goalsList = useMemo(() => [...new Map(rows.map((r) => [r.goal, r])).values()], [rows]);
  const list = rows.filter(
    (r) => (!g || r.goal === g) && (!q || (r.code + " " + r.title).toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <div>
      <div className="ev-tools">
        <input type="search" placeholder="Search evidence: e.g. water, MoU, 3.3.2" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search evidence" />
        <div className="ev-chips" role="tablist">
          <button role="tab" aria-selected={g === 0} onClick={() => setG(0)}>All · {rows.length}</button>
          {goalsList.map((r) => (
            <button key={r.goal} role="tab" aria-selected={g === r.goal} onClick={() => setG(r.goal)} style={{ "--g": r.color } as CSSProperties}>
              <Image src={r.icon} alt={`SDG ${r.goal} icon`} width={20} height={20} /> SDG {r.goal} · {rows.filter((x) => x.goal === r.goal).length}
            </button>
          ))}
        </div>
      </div>
      <div className="reports">
        {list.map((r) => (
          <a key={r.goal + r.code + r.url} className="report" href={r.url} target="_blank" rel="noopener noreferrer" style={{ "--g": r.color } as CSSProperties}>
            <span className="pdf">PDF</span>
            <span><b>SDG {r.goal} · {r.code}</b><span>{r.title}</span></span>
          </a>
        ))}
        {list.length === 0 && <p className="lead">No evidence matches “{q}”.</p>}
      </div>
    </div>
  );
}
