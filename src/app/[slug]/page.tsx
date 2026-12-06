import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import JsonLd from "@/components/JsonLd";
import { goalFaq, goalKeywords, goalLd, pageMeta } from "@/lib/seo";
import { targets } from "@/data/targets";
import { getGoal, goals, goalHero, keywords, shortName, slugOf, tagline, site } from "@/data/site";

export function generateStaticParams() {
  return goals.map((g) => ({ slug: slugOf(g.n) }));
}

const parse = (slug: string) => {
  const m = slug.match(/^sdg-(\d+)$/);
  return m ? getGoal(Number(m[1])) : undefined;
};

const metaDesc: Record<number, string> = {
  3: "SDG 3 Good Health and Well-being at SRIHER, Chennai: community health outreach, free medical camps, disease prevention, mental health support and a smoke-free campus.",
  4: "SDG 4 Quality Education at SRIHER: expanding access to quality education, lifelong learning, vocational training, free resources and inclusive education.",
  5: "SDG 5 Gender Equality at SRIHER: women's access and leadership, mentoring, non-discrimination, maternity, paternity leave and childcare.",
  6: "SDG 6 Clean Water and Sanitation at SRIHER: sustainable water management, wastewater treatment, 53.4% water recycling and lake restoration.",
  9: "SDG 9 Industry, Innovation and Infrastructure at SRIHER, Chennai: university–industry partnerships in AI digital health and robotic surgery, patents and technology transfer, a BIRAC BioNEST incubator with 40+ start-ups, sponsored research labs and GLP pre-clinical research.",
  13: "SDG 13 Climate Action at SRIHER: Climate Action Plan, low-carbon energy audits, climate resilience, climate education and air-quality monitoring.",
  17: "SDG 17 Partnerships for the Goals at SRIHER: government policy engagement, cross-sector collaboration, international research partnerships and NGOs.",
};

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const g = parse((await params).slug);
  if (!g) return {};
  const meta = pageMeta({
    path: `/${slugOf(g.n)}`,
    title: `SDG ${g.n}: ${g.name} at SRIHER (2025–26)`,
    description: `${metaDesc[g.n]} ${g.sections.length} verified highlights, ${g.reports.length} evidence documents (${site.period}).`,
    image: goalHero[g.n],
    keywords: [`SDG ${g.n} ${g.name}`, ...goalKeywords(g.n)],
  });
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
        <div className="bg"><Image src={goalHero[g.n]} alt="" fill priority sizes="100vw" quality={70} /></div>
        <div className="wrap inner enter">
          <span className="big">{g.n}</span>
          <div>
            <p className="crumb"><Link href="/">Home</Link> / Goals / SDG {g.n}</p>
            <h1 className="h-lg">{g.name}</h1>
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
                <Image src={x.icon} alt="" width={36} height={36} />
                {x.name}
              </Link>
            ))}
          </aside>

          <div>
            <nav className="goal-pills" aria-label="Goals">
              {goals.map((x) => (
                <Link key={x.n} href={`/${slugOf(x.n)}`} aria-current={x.n === g.n ? "page" : undefined}>
                  <Image src={x.icon} alt="" width={28} height={28} />
                  SDG {x.n}
                </Link>
              ))}
            </nav>

            <div className="intro-card rv">
              <span className="eyebrow" style={{ width: "fit-content" }}>SDG {g.n} at SRIHER · {site.period}</span>
              <p>{g.intro}</p>
              <div className="toc">
                {g.sections.map((s, i) => <a key={s.title} href={`#h-${i}`}>{s.title}</a>)}
              </div>
            </div>

            {g.sections.map((s, i) => (
              <article className={`hl ${s.photos.length ? "" : "nophoto"}`} id={`h-${i}`} key={s.title}>
                {s.photos.length === 0 ? (
                  <div className="hl-badge rv-s" aria-hidden>
                    <Image src={g.icon} alt="" width={64} height={64} />
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                ) : (
                <Gallery photos={s.photos} className="rv-s" />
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
