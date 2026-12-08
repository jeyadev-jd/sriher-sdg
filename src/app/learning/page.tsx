import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { getGoal } from "@/data/site";
import FeatureRows from "@/components/FeatureRows";
import PageHero from "@/components/PageHero";
import StatTiles from "@/components/StatTiles";

export const metadata: Metadata = pageMeta({
  path: "/learning",
  title: "NSS Activities, SDG Learning & Research at SRIHER",
  description: "Open courses, lifelong learning, NSS and NCC activities and climate-health research at SRIHER that take the Sustainable Development Goals to communities.",
  image: "/img/photos/w-108.webp",
  keywords: ["education for sustainable development","lifelong learning","NSS volunteers","community education","sustainability research"],
});

export default function Learning() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/learning", name: "Learning & research for the SDGs at SRIHER", description: "Open learning, lifelong education, student volunteering and research.", items: [{ name: getGoal(4)!.sections[0].title, description: getGoal(4)!.sections[0].brief },{ name: getGoal(4)!.sections[2].title, description: getGoal(4)!.sections[2].brief },{ name: getGoal(4)!.sections[3].title, description: getGoal(4)!.sections[3].brief },{ name: getGoal(17)!.sections[5].title, description: getGoal(17)!.sections[5].brief },{ name: getGoal(6)!.sections[5].title, description: getGoal(6)!.sections[5].brief },{ name: getGoal(13)!.sections[5].title, description: getGoal(13)!.sections[5].brief },{ name: getGoal(3)!.sections[1].title, description: getGoal(3)!.sections[1].brief },{ name: getGoal(13)!.sections[3].title, description: getGoal(13)!.sections[3].brief },{ name: getGoal(17)!.sections[2].title, description: getGoal(17)!.sections[2].brief },{ name: getGoal(3)!.sections[0].title, description: getGoal(3)!.sections[0].brief }] })} />
      <PageHero eyebrow="Learning & research" h1="SDG learning, NSS activities and research at SRIHER" title={<>Learning that <span style={{ color: "var(--sun)" }}>leaves the classroom.</span></>} lead="SDG 4 quality education and education for sustainable development: open resources, lifelong learning, NSS volunteers and research partnerships, July 2025 – June 2026." img="/img/photos/w-108.webp" />
      <section className="section tight">
        <div className="wrap">
          <StatTiles items={[
            { v: "83", l: "vocational & executive programmes", c: "#c5192d" },
            { v: "6,719+", l: "lifelong-learning participants", c: "#c5192d" },
            { v: "22,000+", l: "community education beneficiaries", c: "#c5192d" },
            { v: "62", l: "open Ph.D. viva-voce examinations", c: "#c5192d" },
            { v: "1,020", l: "NSS volunteers", c: "#19486a" },
            { v: "10,900+", l: "students & staff in outreach", c: "#4c9f38" },
          ]} />
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow rv">SDG 4 · Quality education</span><h2 className="h-lg rv">Open to <span className="accent">everyone.</span></h2></div>
          <FeatureRows items={[{ goal: 4, idx: 0, kicker: "Open resources" }, { goal: 4, idx: 2, kicker: "Lifelong learning" }, { goal: 4, idx: 3, kicker: "Community education" }, { goal: 17, idx: 5, kicker: "Education for the SDGs" }]} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow rv">SDG 3, 6 & 13 · Students in action</span><h2 className="h-lg rv">NSS, NCC & <span className="accent-navy">clubs.</span></h2></div>
          <FeatureRows items={[{ goal: 6, idx: 5, kicker: "NSS lake drives" }, { goal: 13, idx: 5, kicker: "Tree plantation" }, { goal: 3, idx: 1, kicker: "Student outreach" }]} />
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow rv">SDG 13 & 17 · Research</span><h2 className="h-lg rv">Research with <span className="accent">reach.</span></h2></div>
          <FeatureRows items={[{ goal: 13, idx: 3, kicker: "Climate & health" }, { goal: 17, idx: 2, kicker: "Global cohort data" }, { goal: 3, idx: 0, kicker: "Health research partners" }]} />
        </div>
      </section>
    </>
  );
}
