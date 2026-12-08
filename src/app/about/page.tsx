import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import type { CSSProperties } from "react";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import StatTiles from "@/components/StatTiles";
import { evidenceTotal, goals, pillars, site, slugOf } from "@/data/site";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About SRIHER's SDG Approach & Reporting Method",
  description: "How Sri Ramachandra (SRIHER) approaches the UN Sustainable Development Goals, and how its SDG evidence is collected, verified and reported each year.",
  image: "/img/photos/6-lake-2.webp",
  keywords: ["SDG reporting methodology","university SDG strategy","sustainability governance"],
});

const facts = [
  { k: "NAAC", v: "A++", d: "accreditation grade" },
  { k: "UGC", v: "Category I", d: "graded university" },
  { k: "Campus", v: "149.48 acres", d: "Porur, Chennai" },
  { k: "Goals", v: "7", d: "SDGs reported" },
];

export default function About() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/about", type: "AboutPage", name: "About SRIHER and the SDGs", description: "How SRIHER approaches and reports on the Sustainable Development Goals." })} />
      <PageHero eyebrow="About" h1="How SRIHER approaches the Sustainable Development Goals" title={<>Sustainability, <span style={{ color: "var(--sun)" }}>built into care.</span></>} lead={site.about[0]} img="/img/photos/6-lake-2.webp" />

      <section className="section tight">
        <div className="wrap">
          <StatTiles items={facts.map((f) => ({ v: f.v, l: `${f.k} · ${f.d}` }))} />
        </div>
      </section>

      <section className="section cream">
        <div className="wrap dims">
          <div>
            <span className="eyebrow rv">Our approach</span>
            <h2 className="h-lg rv" style={{ marginTop: "1rem" }}>Four ways a university <span className="accent">moves the goals.</span></h2>
            <p className="lead rv" style={{ marginTop: "1rem" }}>{site.about[1]}</p>
          </div>
          <div className="pillars" style={{ marginTop: 0 }}>
            {pillars.map((p, i) => (
              <div className="pillar rv" key={p.title} style={{ "--d": `${i * 0.07}s` } as CSSProperties}>
                <span className="ic"><Icon name={p.icon} /></span>
                <div><h3>{p.title}</h3><p>{p.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv">How we report</span>
            <h2 className="h-lg rv">Verified, <span className="accent-navy">evidence first.</span></h2>
          </div>
          <div className="steps">
            {[
              ["01", "Collect", "Each faculty and office records activity for the reporting year, July 2025 – June 2026."],
              ["02", "Verify", "Figures are checked against the source documents before they are written up."],
              ["03", "Publish", `Every claim links to its evidence file: ${evidenceTotal} documents across seven goals.`],
              ["04", "Submit", "The same evidence is submitted to the Times Higher Education (THE) Sustainability Impact Ratings, formerly the Impact Rankings. An overall rating needs SDG 17 plus at least three other goals; SRIHER reports SDG 17 and six others."],
            ].map(([n, t, b], i) => (
              <div className="step rv" key={n} style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                <span>{n}</span><h3>{t}</h3><p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow rv">The seven goals</span></div>
          <div className="goal-strip">
            {goals.map((g) => (
              <Link key={g.n} href={`/${slugOf(g.n)}`} className="rv-s" style={{ "--g": g.color } as CSSProperties}>
                <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={120} height={120} />
                <span>{g.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
