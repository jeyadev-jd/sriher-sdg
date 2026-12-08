import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { getGoal } from "@/data/site";
import FeatureRows from "@/components/FeatureRows";
import PageHero from "@/components/PageHero";
import StatTiles from "@/components/StatTiles";

export const metadata: Metadata = pageMeta({
  path: "/recognition",
  title: "SRIHER Rankings, Accreditations & SDG Partnerships",
  description: "SRIHER's rankings, accreditations and SDG partnerships: NAAC A++, UGC Category I, Green Champion Award, WHO Collaborating Centre and partner MoUs.",
  image: "/img/photos/17-2-web0.webp",
  keywords: ["NAAC A++","Green Champion Award","WHO Collaborating Centre","university partnerships","MoU"],
});

const marks = [
  { t: "NAAC A++", d: "Highest accreditation grade from the National Assessment and Accreditation Council.", links: [{ l: "AQAR 2020-21", u: "https://media.sriramachandra.edu/ms/storage/2024/05/aqar_2020-21.pdf" }, { l: "SRIHER university profile", u: "https://sriramachandra.edu/university_profile/" }] },
  { t: "UGC Category I", d: "Graded Category I deemed-to-be university by the University Grants Commission.", links: [{ l: "UGC list of Category I deemed universities", u: "https://deemed.ugc.ac.in/Home/ListOfAutonomyCategory" }, { l: "UGC mandatory disclosure", u: "https://sriramachandra.edu/ugc-mandatory-disclosure/" }] },
  { t: "Green Champion Award", d: "District Green Champion for Chennai (2020-21), awarded by the Ministry of Education under the Swachhta Action Plan for sanitation, waste, water and green-campus work.", links: [{ l: "Annual Report 2020-21", u: "https://media.sriramachandra.edu/ms/storage/2024/05/annual-report-2020-21_compressed.pdf" }, { l: "AQAR 2021-22", u: "https://media.sriramachandra.edu/ms/storage/2024/05/aqar_2021-22.pdf" }, { l: "Annual Report 2021-22", u: "https://media.sriramachandra.edu/ms/storage/2025/07/annual-report-2021-22.pdf" }, { l: "Annual Report 2022-23", u: "https://media.sriramachandra.edu/ms/storage/2025/07/annual-report-2022-23.pdf" }, { l: "SDG 13", u: "/sdg-13" }] },
  { t: "WHO Collaborating Centre", d: "WHO Collaborating Centre for Research and Training in Occupational and Environmental Health, designated in 2007.", links: [{ l: "WHO SEARO institute record", u: "https://apps.searo.who.int/PHI/Institute/Details/211" }, { l: "SRIHER Office of Dean Research", u: "https://sriramachandra.edu/sriher-research/about/office-of-dean-research/" }] },
  { t: "THE Sustainability Impact Ratings", d: "Formerly the THE Impact Rankings. Evidence on all seven goals submitted to Times Higher Education.", links: [{ l: "SRIHER on Times Higher Education", u: "https://www.timeshighereducation.com/world-university-rankings/sri-ramachandra-institute-higher-education-and-research" }, { l: "THE participation in AQAR 2021-22", u: "https://media.sriramachandra.edu/ms/storage/2024/05/aqar_2021-22.pdf" }, { l: "SDG evidence files", u: "/evidence" }] },
  { t: "UI GreenMetric", d: "Campus sustainability data reported to the UI GreenMetric World University Rankings.", links: [{ l: "UI GreenMetric", u: "https://greenmetric.ui.ac.id/" }] },
];

export default function Recognition() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/recognition", name: "Recognition & partnerships", description: "Accreditations, awards and SDG partnerships of SRIHER.", items: [...marks.map((m) => ({ name: m.t, description: m.d })), ...[{ name: getGoal(3)!.sections[0].title, description: getGoal(3)!.sections[0].brief },{ name: getGoal(17)!.sections[0].title, description: getGoal(17)!.sections[0].brief },{ name: getGoal(17)!.sections[3].title, description: getGoal(17)!.sections[3].brief },{ name: getGoal(17)!.sections[4].title, description: getGoal(17)!.sections[4].brief },{ name: getGoal(13)!.sections[5].title, description: getGoal(13)!.sections[5].brief }]] })} />
      <PageHero eyebrow="Recognition & partnerships" h1="SRIHER rankings, accreditations and SDG partnerships" title={<>Recognised for impact. <span style={{ color: "var(--sun)" }}>Stronger together.</span></>} lead="Accreditations, sustainability awards and SDG 17 partnerships with government, universities, industry and NGOs." img="/img/photos/17-2-web0.webp" />
      <section className="section tight">
        <h2 className="sr-only">Rankings and accreditation at SRIHER</h2>
        <div className="wrap">
          <ol className="honours">
            {marks.map((m, i) => (
              <li key={m.t} className="rv" style={{ ["--d" as string]: `${i * 0.05}s` }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.t}</h3>
                <p>
                  {m.d}
                  <span className="mk-links">
                    {m.links.map((k) =>
                      k.u.startsWith("/") ? (
                        <Link key={k.u} href={k.u}>{k.l} →</Link>
                      ) : (
                        <a key={k.u} href={k.u} target="_blank" rel="noopener noreferrer">{k.l} ↗</a>
                      ),
                    )}
                  </span>
                </p>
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
