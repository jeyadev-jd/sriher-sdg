import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { getGoal } from "@/data/site";
import FeatureRows from "@/components/FeatureRows";
import PageHero from "@/components/PageHero";
import StatTiles from "@/components/StatTiles";

export const metadata: Metadata = pageMeta({
  path: "/campus",
  title: "Sustainable campus: water, energy & green cover",
  description: "How SRIHER runs its 149.48-acre Chennai campus: 53.4% of water recycled through a 3,000 KLD treatment plant, rainwater harvesting, 33,022 GJ low-carbon energy and a 53.7% green belt.",
  image: "/img/photos/w-20.webp",
  keywords: ["green campus","water recycling campus","rainwater harvesting","campus energy audit","zero liquid discharge","net zero campus India"],
});

export default function Campus() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/campus", name: "Sustainable campus at SRIHER", description: "Water recycling, rainwater harvesting, energy and green cover on the 149.48-acre SRIHER campus.", items: [{ name: getGoal(6)!.sections[1].title, description: getGoal(6)!.sections[1].brief },{ name: getGoal(6)!.sections[2].title, description: getGoal(6)!.sections[2].brief },{ name: getGoal(6)!.sections[4].title, description: getGoal(6)!.sections[4].brief },{ name: getGoal(6)!.sections[6].title, description: getGoal(6)!.sections[6].brief },{ name: getGoal(13)!.sections[0].title, description: getGoal(13)!.sections[0].brief },{ name: getGoal(13)!.sections[6].title, description: getGoal(13)!.sections[6].brief },{ name: getGoal(13)!.sections[2].title, description: getGoal(13)!.sections[2].brief },{ name: getGoal(13)!.sections[4].title, description: getGoal(13)!.sections[4].brief }] })} />
      <PageHero eyebrow="Campus operations" title={<>A campus that <span style={{ color: "var(--sun)" }}>runs on its own water.</span></>} lead="SDG 6 clean water and SDG 13 climate action on SRIHER's 149.48-acre green campus in Porur: water recycling, rainwater harvesting, low-carbon energy and green cover, July 2025 – June 2026." img="/img/photos/w-20.webp" />
      <section className="section tight">
        <div className="wrap">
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
          <div className="sec-head"><span className="eyebrow rv">SDG 6 · Clean water</span><h2 className="h-lg rv">Treat, reuse, <span className="accent-navy">recharge.</span></h2></div>
          <FeatureRows items={[{ goal: 6, idx: 1, kicker: "Wastewater" }, { goal: 6, idx: 2, kicker: "Water reuse" }, { goal: 6, idx: 4, kicker: "Rainwater harvesting" }, { goal: 6, idx: 6, kicker: "Water-saving fittings" }]} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow rv">SDG 13 · Energy & climate</span><h2 className="h-lg rv">Measured, planned, <span className="accent">cut.</span></h2></div>
          <FeatureRows items={[{ goal: 13, idx: 0, kicker: "Energy audit" }, { goal: 13, idx: 6, kicker: "Emission cuts & waste" }, { goal: 13, idx: 2, kicker: "Climate Action Plan" }, { goal: 13, idx: 4, kicker: "Air-quality monitoring" }]} />
        </div>
      </section>
    </>
  );
}
