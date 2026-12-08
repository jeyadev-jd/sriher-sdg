import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { climateExplainer, ratingsName } from "@/data/extra";
import storyList from "@/data/stories.json";
import JsonLd from "@/components/JsonLd";
import { goalFaq, goalKeywords, goalLd, pageMeta } from "@/lib/seo";
import { targets } from "@/data/targets";
import { getGoal, goals, photoAlt, goalHero, keywords, shortName, slugOf, tagline, site } from "@/data/site";

export function generateStaticParams() {
  return goals.map((g) => ({ slug: slugOf(g.n) }));
}

const parse = (slug: string) => {
  const m = slug.match(/^sdg-(\d+)$/);
  return m ? getGoal(Number(m[1])) : undefined;
};

const metaTitle: Record<number, string> = {
  3: "SDG 3 at SRIHER: Good Health & Well-being, Free Camps",
  4: "SDG 4 at SRIHER: Quality Education & Open Learning",
  5: "SDG 5 at SRIHER: Gender Equality & Women's Leadership",
  6: "SDG 6 at SRIHER: Clean Water, Recycling & Lake Clean-ups",
  9: "SDG 9 at SRIHER: Innovation, Patents & BioNEST Incubator",
  13: "SDG 13 at SRIHER: Climate Action, Energy Audit & Trees",
  17: "SDG 17 at SRIHER: Partnerships for the Goals",
};
const metaDesc: Record<number, string> = {
  3: "SRIHER's SDG 3 work in 2025–26: 801 outreach activities reaching 63,992 people, free medical camps, student mental health support and a smoke-free campus.",
  4: "SRIHER's SDG 4 work in 2025–26: free open learning resources, public lectures, lifelong and vocational training, and school outreach across Chennai.",
  5: "SRIHER's SDG 5 work in 2025–26: women's access and leadership, mentoring, anti-harassment policy, maternity and childcare support, with evidence.",
  6: "SRIHER's SDG 6 work in 2025–26: 53.4% of campus water recycled, rainwater harvesting, water-use tracking and lake restoration with Chennai communities.",
  9: "SRIHER's SDG 9 work in 2025–26: AI digital health and robotic surgery partnerships, patents, GLP labs and a BIRAC BioNEST incubator with 40+ start-ups.",
  13: "SRIHER's SDG 13 work in 2025–26: a Climate Action Plan, annual energy audits, climate and health research, and 4,045 saplings planted with NGO partners.",
  17: "SRIHER's SDG 17 work in 2025–26: government policy input, global research collaborations, NGO partnerships and public SDG reporting, with evidence.",
};

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const g = parse((await params).slug);
  if (!g) return {};
  // full title kept under 60 characters (no " | SRIHER SDG" suffix)
  const t = metaTitle[g.n];
  const meta = pageMeta({
    path: `/${slugOf(g.n)}`,
    title: t,
    description: metaDesc[g.n],
    image: goalHero[g.n],
    keywords: [`SDG ${g.n} ${g.name}`, ...goalKeywords(g.n)],
  });
  meta.title = { absolute: t };
  if (meta.openGraph) meta.openGraph.title = t;
  if (meta.twitter) meta.twitter.title = t;
  meta.alternates = { ...meta.alternates, types: { "text/markdown": `/ai/${slugOf(g.n)}.md` } };
  return meta;
}

export default async function GoalPage({ params }: PageProps<"/[slug]">) {
  const g = parse((await params).slug);
  if (!g) notFound();
  const idx = goals.findIndex((x) => x.n === g.n);
  const prev = goals[(idx - 1 + goals.length) % goals.length];
  const next = goals[(idx + 1) % goals.length];
  const style = { "--g": g.color } as CSSProperties;

  return (
    <div style={style}>
      <JsonLd data={goalLd(g)} />
      <section className="ghero">
        <div className="bg"><Image src={goalHero[g.n]} alt={`SDG ${g.n} ${g.name} at SRIHER`} fill priority sizes="100vw" quality={70} /></div>
        <div className="wrap inner enter">
          <span className="big" aria-hidden>{g.n}</span>
          <div>
            <h1 className="ghero-h1"><span>SDG {g.n}:</span> {g.name} <span>at SRIHER</span></h1>
            <p>{tagline[g.n]}</p>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap goal-layout">
          <aside className="side" aria-label="Goals">
            <span className="label">Our goals</span>
            {goals.map((x) => (
              <Link key={x.n} href={`/${slugOf(x.n)}`} aria-current={x.n === g.n ? "page" : undefined} style={{ "--g": x.color } as CSSProperties}>
                <Image src={x.icon} alt={`SDG ${x.n}: ${x.name}`} width={36} height={36} />
                {x.name}
              </Link>
            ))}
          </aside>

          <div>
            <nav className="goal-pills" aria-label="Goals">
              {goals.map((x) => (
                <Link key={x.n} href={`/${slugOf(x.n)}`} aria-current={x.n === g.n ? "page" : undefined}>
                  <Image src={x.icon} alt={`SDG ${x.n}: ${x.name}`} width={28} height={28} />
                  SDG {x.n}
                </Link>
              ))}
            </nav>

            <div className="intro-card rv">
              <span className="eyebrow" style={{ width: "fit-content" }}>SDG {g.n} at SRIHER · {site.period}</span>
              <p>{g.intro}</p>
              <p className="intro-note">Evidence for this goal is submitted to the {ratingsName}.</p>
              <div className="toc">
                {g.sections.map((s, i) => <a key={s.title} href={`#h-${i}`}>{s.title}</a>)}
              </div>
            </div>

            {g.n === 13 && (
              <section className="climate-explain rv" aria-labelledby="what-climate">
                <h2 id="what-climate" className="h-md">{climateExplainer.title}</h2>
                {climateExplainer.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                <div className="tree-drive">
                  <div className="tree-num"><b>4,045</b><span>saplings planted</span></div>
                  <div>
                    <h3>{climateExplainer.treeTitle}</h3>
                    <p>{climateExplainer.tree}</p>
                  </div>
                </div>
              </section>
            )}

            {g.sections.map((s, i) => (
              <article className={`hl ${s.photos.length ? "" : "nophoto"}`} id={`h-${i}`} key={s.title}>
                {s.photos.length === 0 ? (
                  <div className="hl-badge rv-s" aria-hidden>
                    <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={64} height={64} />
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                ) : (
                <Gallery photos={s.photos.map((p) => ({ ...p, alt: photoAlt(p.src, p.label) }))} className="rv-s" />
                )}
                <div className="rv">
                  <span className="idx">SDG {g.n} · Highlight {String(i + 1).padStart(2, "0")}</span>
                  <h2 className="h-md">{s.title}</h2>
                  <p>{s.brief}</p>
                  <div className="ev">
                    {s.evidence.map((e) => (
                      <a key={e.code + e.url} href={e.url} target="_blank" rel="noopener noreferrer" title={e.title}>
                        <code>{e.code}</code> Evidence ↗
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {storyList.some((x) => x.goal === g.n) && (
              <section className="goal-stories" aria-labelledby="goal-stories">
                <h2 id="goal-stories" className="h-md">SDG {g.n} stories from SRIHER</h2>
                <ul>
                  {storyList.filter((x) => x.goal === g.n).map((x) => (
                    <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer">{x.title} <span aria-hidden>↗</span></a><span>{x.tag}</span></li>
                  ))}
                </ul>
                <Link href="/stories" className="goal-stories-all">All SDG stories →</Link>
              </section>
            )}

            <div style={{ marginTop: "3rem" }}>
              <div className="sec-head" style={{ textAlign: "left", justifyItems: "start", marginBottom: "1.5rem" }}>
                <span className="eyebrow rv">Evidence &amp; reports</span>
                <h2 className="h-md rv">All {g.reports.length} evidence documents for SDG {g.n}</h2>
              </div>
              <div className="reports">
                {g.reports.map((r, i) => (
                  <a key={r.code + r.url} className="report rv" style={{ "--d": `${Math.min(i, 8) * 0.04}s` } as CSSProperties} href={r.url} target="_blank" rel="noopener noreferrer">
                    <span className="pdf">PDF</span>
                    <span><b>{r.code}</b><span>{r.title}</span></span>
                  </a>
                ))}
                {g.progressReport && !g.reports.some((r) => r.url === g.progressReport!.url) && (
                  <a className="report rv" href={g.progressReport.url} target="_blank" rel="noopener noreferrer">
                    <span className="pdf">PDF</span>
                    <span><b>{g.progressReport.code}</b><span>Progress report: {g.progressReport.title}</span></span>
                  </a>
                )}
              </div>
            </div>

            <section className="targets rv" aria-labelledby="tg-h">
              <span className="eyebrow">UN targets</span>
              <h2 id="tg-h" className="h-md" style={{ margin: ".8rem 0 1rem" }}>SDG {g.n} targets this work supports</h2>
              <ul>
                {targets[g.n].map(([t, l]) => <li key={t}><b>{t}</b><span>{l}</span></li>)}
              </ul>
            </section>

            <div style={{ marginTop: "3rem" }} className="rv">
              <span className="eyebrow">SDG {g.n} keywords</span>
              <div className="kw-cloud" style={{ justifyContent: "flex-start", marginTop: "1rem" }}>
                {keywords[g.n].map((w) => <span key={w} className="kw g">{w}</span>)}
              </div>
            </div>

            <section className="faq rv" aria-labelledby="faq-h">
              <span className="eyebrow">Questions & answers</span>
              <h2 id="faq-h" className="h-md" style={{ margin: ".8rem 0 1rem" }}>SDG {g.n} at SRIHER, in brief</h2>
              {goalFaq(g).mainEntity.map((q) => (
                <details key={q.name}>
                  <summary>{q.name}</summary>
                  <p>{q.acceptedAnswer.text}</p>
                </details>
              ))}
            </section>

            <div className="next-goal" style={{ marginTop: "3.5rem" }}>
              <Link href={`/${slugOf(prev.n)}`} style={{ "--g": prev.color } as CSSProperties}>
                <span>←</span><span><small>Previous</small><strong>SDG {prev.n} · {shortName[prev.n]}</strong></span>
              </Link>
              <Link href={`/${slugOf(next.n)}`} style={{ "--g": next.color } as CSSProperties}>
                <span><small>Next</small><strong>SDG {next.n} · {shortName[next.n]}</strong></span><span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
