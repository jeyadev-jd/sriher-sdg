import type { CSSProperties } from "react";
import CountUp from "./CountUp";

export type Tile = { v: string; l: string; c?: string };

/** Editorial figure strip: big counting numbers on hairline rules, no boxes. */
export default function StatTiles({ items }: { items: Tile[] }) {
  return (
    <dl className="figs" style={{ "--n": items.length, "--len": Math.max(...items.map((t) => t.v.length)) } as CSSProperties}>
      {items.map((t, i) => (
        <div key={t.l} className="fig rv" style={{ "--d": `${i * 0.07}s`, "--g": t.c ?? "var(--navy)" } as CSSProperties}>
          <dt><CountUp text={t.v} /></dt>
          <dd>{t.l}</dd>
        </div>
      ))}
    </dl>
  );
}
