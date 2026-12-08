import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import type { CSSProperties } from "react";
import Counter from "@/components/Counter";
import CountUp from "@/components/CountUp";
import PageHero from "@/components/PageHero";
import { goals, shortName, site, slugOf } from "@/data/site";

export const metadata: Metadata = pageMeta({
  path: "/impact",
  title: "SRIHER SDG Impact in Numbers 2025–26 | Key Results",
  description: "SRIHER's verified SDG results for July 2025 – June 2026: 801 outreach activities, 63,992 people reached, 53.4% water recycled, 4,045 saplings planted.",
  image: "/img/photos/13-1-web0.webp",
  keywords: ["SDG impact metrics","university impact report","sustainability statistics"],
});

/** first number in a brief, used as the headline figure for each highlight */
function headline(brief: string) {
  const m = brief.match(/(\d[\d,.]*\s?(?:%|KLD|kg|km)?)/);
  return m ? m[1].trim() : null;
}

export default function Impact() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/impact", name: "SRIHER SDG impact in numbers", description: "Verified SDG results for July 2025 – June 2026.", items: goals.flatMap((g) => g.sections.map((s) => ({ name: `SDG ${g.n}: ${s.title}`, description: s.brief }))) })} />
      <PageHero eyebrow="Impact" h1="SRIHER's SDG impact in numbers, 2025–26" title={<>Our year <span style={{ color: "var(--sun)" }}>in numbers.</span></>} lead={`Verified results from ${site.period}, drawn from the evidence submitted to THE Sustainability Impact Ratings (formerly Impact Rankings).`} img="/img/photos/13-1-web0.webp" />

      <section className="stats" style={{ marginTop: "-3rem" }}>
        <div className="wrap">
          <div className="band rv-s">
            {site.stats.map((s) => (
              <div className="stat" key={s.label}><Counter value={s.value} suffix={s.suffix} /><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </section>

      {goals.map((g, gi) => (
        <section key={g.n} className={`section ${gi % 2 ? "" : "cream"}`} style={{ "--g": g.color } as CSSProperties}>
          <div className="wrap">
            <div className="imp-head rv">
              <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={72} height={72} />
              <div>
                <span className="idx">SDG {g.n}</span>
                <h2 className="h-md">{g.name}</h2>
              </div>
              <Link href={`/${slugOf(g.n)}`} className="btn btn-navy" style={{ marginLeft: "auto", background: g.color }}>Explore {shortName[g.n]} <span className="arrow">→</span></Link>
            </div>
            <div className="imp-grid">
              {g.sections.map((s, i) => {
                const h = headline(s.orig_brief ?? s.brief);
                return (
                  <Link key={s.title} href={`/${slugOf(g.n)}#h-${i}`} className="imp-card rv" style={{ "--d": `${(i % 4) * 0.06}s` } as CSSProperties}>
                    {h && <b><CountUp text={h} /></b>}
                    <h3>{s.title}</h3>
                    <p>{s.brief}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
