import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { getGoal } from "@/data/site";
import FeatureRows from "@/components/FeatureRows";
import PageHero from "@/components/PageHero";
import StatTiles from "@/components/StatTiles";

export const metadata: Metadata = pageMeta({
  path: "/recognition",
  title: "Recognition & partnerships",
  description: "SRIHER's accreditations, awards and SDG partnerships: NAAC A++, UGC Category I, Green Champion Award, WHO Collaborating Centre and MoUs with universities, government and NGOs.",
  image: "/img/photos/17-2-web0.webp",
  keywords: ["NAAC A++","Green Champion Award","WHO Collaborating Centre","university partnerships","MoU"],
});

const marks = [
  { t: "NAAC A++", d: "Highest accreditation grade from the National Assessment and Accreditation Council." },
  { t: "UGC Category I", d: "Graded Category I deemed-to-be university by the University Grants Commission." },
  { t: "Green Champion Award", d: "Ministry of Education award for campus sustainability work." },
  { t: "WHO Collaborating Centre", d: "Recognised centre informing climate and health planning." },
  { t: "THE Impact Rankings", d: "Evidence on all six goals submitted to Times Higher Education." },
  { t: "UI GreenMetric", d: "Campus sustainability data reported to the UI GreenMetric World University Rankings." },
];

export default function Recognition() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/recognition", name: "Recognition & partnerships", description: "Accreditations, awards and SDG partnerships of SRIHER.", items: [...marks.map((m) => ({ name: m.t, description: m.d })), ...[{ name: getGoal(3)!.sections[0].title, description: getGoal(3)!.sections[0].brief },{ name: getGoal(17)!.sections[0].title, description: getGoal(17)!.sections[0].brief },{ name: getGoal(17)!.sections[3].title, description: getGoal(17)!.sections[3].brief },{ name: getGoal(17)!.sections[4].title, description: getGoal(17)!.sections[4].brief },{ name: getGoal(13)!.sections[5].title, description: getGoal(13)!.sections[5].brief }]] })} />
      <PageHero eyebrow="Recognition & partnerships" title={<>Recognised for impact. <span style={{ color: "var(--sun)" }}>Stronger together.</span></>} lead="Accreditations, sustainability awards and SDG 17 partnerships with government, universities, industry and NGOs." img="/img/photos/17-2-web0.webp" />
      <section className="section tight">
        <div className="wrap">
          <ol className="honours">
            {marks.map((m, i) => (
              <li key={m.t} className="rv" style={{ ["--d" as string]: `${i * 0.05}s` }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <StatTiles items={[
            { v: "14", l: "health collaborations in 2025–26", c: "#4c9f38" },
            { v: "10", l: "formal MoUs signed", c: "#19486a" },
            { v: "6", l: "sports facilities shared under MoUs", c: "#4c9f38" },
            { v: "CAD 44,000", l: "Transforming Cleft community project", c: "#19486a" },
          ]} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow rv">SDG 17 · Partnerships for the goals</span><h2 className="h-lg rv">Working with <span className="accent-navy">partners.</span></h2></div>
          <FeatureRows items={[{ goal: 3, idx: 0, kicker: "Universities & hospitals" }, { goal: 17, idx: 0, kicker: "Government" }, { goal: 17, idx: 3, kicker: "International best practice" }, { goal: 17, idx: 4, kicker: "NGOs" }, { goal: 13, idx: 5, kicker: "Environmental NGOs" }]} />
        </div>
      </section>
    </>
  );
}
