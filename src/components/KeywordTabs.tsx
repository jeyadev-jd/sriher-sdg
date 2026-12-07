"use client";

import Image from "next/image";
import { useState } from "react";
import type { CSSProperties } from "react";

type G = { n: number; color: string; short: string; icon: string; words: string[] };

export default function KeywordTabs({ groups }: { groups: G[] }) {
  const [sel, setSel] = useState(groups[0].n);
  const g = groups.find((x) => x.n === sel)!;
  return (
    <div style={{ "--g": g.color } as CSSProperties}>
      <div className="kw-tabs" role="tablist">
        {groups.map((x) => (
          <button key={x.n} role="tab" aria-selected={x.n === sel} onClick={() => setSel(x.n)} onMouseEnter={() => setSel(x.n)} onFocus={() => setSel(x.n)} style={{ "--g": x.color } as CSSProperties}>
            <Image src={x.icon} alt={`SDG ${x.n} icon`} width={80} height={80} />{x.short}
          </button>
        ))}
      </div>
      <div className="kw-cloud" key={sel}>
        {g.words.map((w, k) => (
          <span key={w} className="kw g enter-chip" style={{ animationDelay: `${k * 25}ms` }}>{w}</span>
        ))}
      </div>
    </div>
  );
}
