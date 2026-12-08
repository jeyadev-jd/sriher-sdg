import type React from "react";
import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { getGoal } from "@/data/site";
import { campusFaqs as faqs } from "@/data/extra";
import FeatureRows from "@/components/FeatureRows";
import PageHero from "@/components/PageHero";
import StatTiles from "@/components/StatTiles";

export const metadata: Metadata = pageMeta({
  path: "/campus",
  title: "Green Campus in Chennai: Water, Energy & Trees | SRIHER",
  description: "SRIHER's 149 acre green campus in Chennai recycles 53.4% of its water, harvests rainwater, tracks low-carbon energy and keeps a 53.7% green belt.",
  image: "/img/photos/w-20.webp",
  keywords: ["green campus","water recycling campus","rainwater harvesting","campus energy audit","net zero campus India"],
});



export default function Campus() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/campus", name: "Sustainable campus at SRIHER", description: "Water recycling, rainwater harvesting, energy and green cover on the 149.48 acre SRIHER campus.", items: [{ name: getGoal(6)!.sections[1].title, description: getGoal(6)!.sections[1].brief },{ name: getGoal(6)!.sections[2].title, description: getGoal(6)!.sections[2].brief },{ name: getGoal(6)!.sections[4].title, description: getGoal(6)!.sections[4].brief },{ name: getGoal(6)!.sections[6].title, description: getGoal(6)!.sections[6].brief },{ name: getGoal(13)!.sections[0].title, description: getGoal(13)!.sections[0].brief },{ name: getGoal(13)!.sections[6].title, description: getGoal(13)!.sections[6].brief },{ name: getGoal(13)!.sections[2].title, description: getGoal(13)!.sections[2].brief },{ name: getGoal(13)!.sections[4].title, description: getGoal(13)!.sections[4].brief }] })} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <PageHero eyebrow="Campus operations" h1="SRIHER's green campus: water, energy and green cover" title={<>A campus that <span style={{ color: "var(--sun)" }}>runs on its own water.</span></>} lead="SDG 6 clean water and SDG 13 climate action on SRIHER's 149.48 acre green campus in Porur: water recycling, rainwater harvesting, low-carbon energy and green cover, July 2025 – June 2026." img="/img/photos/w-20.webp" />
      <section className="section tight">
        <div className="wrap">
          <div className="campus-intro rv">
            <div className="ci-text">
              <span className="eyebrow">Green campus · Porur, Chennai</span>
              <p className="ci-lead">
                SRIHER&apos;s green campus covers <b>149.48 acres</b> and runs much of its own water cycle: it treats all its wastewater,
                reuses <b>53.4%</b> of its water and recharges the ground with rainwater.
              </p>
              <p>Energy is measured every year, low-carbon sources are growing, and more than half the campus is green belt.</p>
            </div>
            <nav className="ci-pillars" aria-label="On this page">
              <a href="#water" style={{ "--c": "#26bde2" } as React.CSSProperties}><span className="ci-top"><i className="ci-ic"><svg viewBox="0 0 24 24" aria-hidden><path d="M12 2.7s-6.5 7.3-6.5 12a6.5 6.5 0 0 0 13 0c0-4.7-6.5-12-6.5-12z"/></svg></i><b>Water</b></span><strong>53.4%</strong><span>of water recycled</span><em aria-hidden>→</em></a>
              <a href="#energy" style={{ "--c": "#e8a200" } as React.CSSProperties}><span className="ci-top"><i className="ci-ic"><svg viewBox="0 0 24 24" aria-hidden><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/></svg></i><b>Energy</b></span><strong>33,022 GJ</strong><span>low-carbon energy</span><em aria-hidden>→</em></a>
              <a href="#waste" style={{ "--c": "#c5192d" } as React.CSSProperties}><span className="ci-top"><i className="ci-ic"><svg viewBox="0 0 24 24" aria-hidden><path d="M12 4a8 8 0 0 1 7.4 5H22l-3.5 4.5L15 9h2.2A6 6 0 0 0 6.3 9.9L4.5 9A8 8 0 0 1 12 4zm-8.5 6.5L7 15H4.8a6 6 0 0 0 10.9.9l1.8.9A8 8 0 0 1 2.6 15H0z" transform="translate(1 1) scale(.92)"/></svg></i><b>Waste</b></span><strong>Zero</strong><span>wastewater discharged</span><em aria-hidden>→</em></a>
              <a href="#green" style={{ "--c": "#3f7e44" } as React.CSSProperties}><span className="ci-top"><i className="ci-ic"><svg viewBox="0 0 24 24" aria-hidden><path d="M12 2a5 5 0 0 0-4.6 3A4.5 4.5 0 0 0 5 13.4 4 4 0 0 0 9 18h2v4h2v-4h2a4 4 0 0 0 4-4.6A4.5 4.5 0 0 0 16.6 5 5 5 0 0 0 12 2z"/></svg></i><b>Green cover</b></span><strong>53.7%</strong><span>of campus is green belt</span><em aria-hidden>→</em></a>
            </nav>
          </div>
          <StatTiles items={[
            { v: "53.4%", l: "of water demand met by recycled water", c: "#26bde2" },
            { v: "3,000 KLD", l: "combined effluent treatment plant", c: "#26bde2" },
            { v: "36", l: "recharge pits, plus 9 open wells", c: "#26bde2" },
            { v: "33,022 GJ", l: "energy from low-carbon sources and savings", c: "#3f7e44" },
            { v: "53.7%", l: "of campus under green belt", c: "#3f7e44" },
            { v: "4,045", l: "saplings planted by NSS", c: "#3f7e44" },
          ]} />
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <div className="sec-head" id="water"><span className="eyebrow rv">SDG 6 · Clean water</span><h2 className="h-lg rv">Water: treat, reuse, <span className="accent-navy">recharge.</span></h2></div>
          <FeatureRows items={[{ goal: 6, idx: 1, kicker: "Wastewater" }, { goal: 6, idx: 2, kicker: "Water reuse" }, { goal: 6, idx: 4, kicker: "Rainwater harvesting" }, { goal: 6, idx: 6, kicker: "Water-saving fittings" }]} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-head" id="energy"><span className="eyebrow rv">SDG 13 · Energy & climate</span><h2 className="h-lg rv">Energy: measured, planned, <span className="accent">cut.</span></h2></div>
          <FeatureRows items={[{ goal: 13, idx: 0, kicker: "Energy audit" }, { goal: 13, idx: 6, kicker: "Emission cuts & waste" }, { goal: 13, idx: 2, kicker: "Climate Action Plan" }, { goal: 13, idx: 4, kicker: "Air-quality monitoring" }]} />
        </div>
      </section>
      <section className="section cream">
        <div className="wrap campus-two">
          <div className="campus-block rv" id="waste">
            <span className="eyebrow">Waste</span>
            <h2 className="h-md">Waste: reduce, reuse, recover</h2>
            <p>
              Waste is one of the nine areas in SRIHER&apos;s Climate Action Plan (policy INF2502). On campus, biogas turns organic waste into energy,
              treated wastewater is reused instead of discharged, and students run reuse drives such as &lsquo;Paal Cover to Payir Cover Thittam&rsquo;,
              which turns used milk pouches into sapling bags.
            </p>
          </div>
          <div className="campus-block rv" id="green">
            <span className="eyebrow">Green cover</span>
            <h2 className="h-md">Green cover: 53.7% of the campus</h2>
            <p>
              More than half of the campus is green belt, watered with 1,142.11 KLD of treated water. A 12.9 acre pond stores rainwater, NSS volunteers
              planted 4,045 saplings in 2025–26, and SRIHER holds the Ministry of Education&apos;s Green Champion Award.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap campus-faq">
          <h2 className="h-md">Green campus: common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="faq-item">
              <summary><h3>{q}</h3></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
