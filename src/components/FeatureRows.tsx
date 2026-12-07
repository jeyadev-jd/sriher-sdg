import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getGoal, size, slugOf } from "@/data/site";

export type Feature = { goal: number; idx: number; kicker?: string };

/** Pulls a highlight straight from content.json so every figure stays the verified one. */
export default function FeatureRows({ items }: { items: Feature[] }) {
  return (
    <div className="frows">
      {items.map((f, k) => {
        const g = getGoal(f.goal)!;
        const s = g.sections[f.idx];
        const p = s.photos[0];
        return (
          <article key={`${f.goal}-${f.idx}`} className={`frow ${k % 2 ? "rev" : ""}`} style={{ "--g": g.color } as CSSProperties}>
            <div className="frow-ph rv-s">
              {p ? (
                <Image src={p.src} alt={p.label} width={size(p.src)[0]} height={size(p.src)[1]} sizes="(max-width: 860px) 100vw, 50vw" />
              ) : (
                <div className="frow-none">
                  <span className="big">{g.n}</span>
                  <span className="cap"><Image src={g.icon} alt={`SDG ${g.n} icon`} width={44} height={44} /> {s.title}</span>
                </div>
              )}
            </div>
            <div className="frow-tx rv">
              <span className="idx">{f.kicker ?? `SDG ${g.n}`}</span>
              <h3 className="h-md">{s.title}</h3>
              <p>{s.brief}</p>
              <div className="frow-links">
                {s.evidence.slice(0, 3).map((e) => (
                  <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer" className="chip">{e.code} Evidence ↗</a>
                ))}
                <Link href={`/${slugOf(g.n)}#h-${f.idx}`} className="more">Read on SDG {g.n} page →</Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
