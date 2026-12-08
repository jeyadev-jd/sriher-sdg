import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ReportReader from "@/components/ReportReader";
import { getGoal, goalHero, slugOf } from "@/data/site";
import { BASE, MAIN, ORG, crumbs, goalKeywords, pageMeta } from "@/lib/seo";
import { reportBySlug, reportFor, reportPath, reports } from "@/lib/reports";

export const dynamicParams = false;
export function generateStaticParams() {
  return reports.map((r) => ({ report: r.slug }));
}

type Props = { params: Promise<{ report: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = reportBySlug((await params).report);
  if (!r) return {};
  const g = r.goal ? getGoal(r.goal)! : null;
  const kw = [
    r.title, `${r.title} PDF`, `SRIHER ${r.title}`, `Sri Ramachandra ${r.title}`,
    g ? `SDG ${g.n} report ${r.label}` : `SDG report ${r.label}`,
    g ? `SDG ${g.n} ${g.name} university report` : "university SDG impact report",
    `THE Impact Rankings ${r.label}`, `SDG ${r.label} report SRIHER`, "SRIHER SDG report PDF", "Sri Ramachandra SDG report",
    ...(g ? goalKeywords(g.n).slice(0, 12) : []),
  ];
  const meta = pageMeta({
    path: reportPath(r),
    title: r.title,
    description: g
      ? `${r.title} from SRIHER (Sri Ramachandra), Chennai: ${r.highlights.length} highlights on ${g.name.toLowerCase()} for ${r.period}, as submitted to THE Impact Rankings. Read online or download the PDF.`
      : `${r.title} from SRIHER (Sri Ramachandra), Chennai: SDG ${r.highlights.map((h) => h.code.replace("SDG ", "")).join(", ")} for ${r.period}, as submitted to THE Impact Rankings. Read online or download the PDF.`,
    image: r.cover,
    keywords: kw,
  });
  // the PDF and a plain-text copy of the same report, for search engines and AI agents
  meta.alternates = { ...meta.alternates, types: { "application/pdf": `${BASE}${r.pdf}`, "text/markdown": `${BASE}/ai/report-${r.slug}.md` } };
  return meta;
}

export default async function ReportPage({ params }: Props) {
  const r = reportBySlug((await params).report);
  if (!r) notFound();
  const g = r.goal ? getGoal(r.goal)! : null;
  const url = `${BASE}${reportPath(r)}`;
  const full = reportFor(r.year);
  const sameGoal = g ? reports.filter((x) => x.goal === g.n && x.slug !== r.slug) : [];
  const sameYear = reports.filter((x) => x.year === r.year && x.goal && x.slug !== r.slug);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Report", "@id": `${url}#report`, url, name: r.title, headline: r.title, description: r.summary,
        inLanguage: "en", thumbnailUrl: `${BASE}${r.cover}`,
        temporalCoverage: r.period, numberOfPages: r.pages, encodingFormat: "application/pdf",
        author: { "@id": `${MAIN}/#org` }, publisher: { "@id": `${MAIN}/#org` },
        sourceOrganization: { "@type": "CollegeOrUniversity", name: ORG, url: MAIN },
        about: g ? [{ "@type": "Thing", name: `SDG ${g.n}: ${g.name}`, sameAs: `https://sdgs.un.org/goals/goal${g.n}` }, { "@type": "Thing", name: "THE Impact Rankings" }]
          : [{ "@type": "Thing", name: "UN Sustainable Development Goals" }, { "@type": "Thing", name: "THE Impact Rankings" }],
        keywords: g ? `SDG ${g.n}, ${g.name}, SRIHER, THE Impact Rankings, ${r.label}` : `SDG report, SRIHER, THE Impact Rankings, ${r.label}`,
        associatedMedia: { "@type": "MediaObject", contentUrl: `${BASE}${r.pdf}`, encodingFormat: "application/pdf", name: `${r.title} (PDF)` },
        ...(r.goal && full ? { isPartOf: { "@type": "Report", name: full.title, url: `${BASE}${reportPath(full)}` } } : {}),
        hasPart: r.sections.map((x) => ({ "@type": "CreativeWork", name: `${x.code}: ${x.title}`, ...(x.text ? { text: x.text } : {}) })),
        image: [
          { "@type": "ImageObject", contentUrl: `${BASE}${r.cover}`, caption: `Cover page of the ${r.title}`, representativeOfPage: true },
          ...r.sections.flatMap((x) => x.photos.map((p) => ({ "@type": "ImageObject", contentUrl: `${BASE}${p.src}`, caption: p.alt, creditText: "SRIHER" }))),
        ],
        encoding: { "@type": "MediaObject", contentUrl: `${BASE}/ai/report-${r.slug}.md`, encodingFormat: "text/markdown", name: `${r.title} (full text)` },
      },
      crumbs([["Home", "/"], ["SDG Reports", "/reports"], [r.title, reportPath(r)]]),
    ],
  };

  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        eyebrow={`${g ? `SDG ${g.n} · ` : ""}Impact Report ${r.label}`}
        title={g ? <>SDG {g.n}: {g.name} <span style={{ color: "var(--sun)" }}>Impact Report {r.label}</span></> : <>SRIHER SDG <span style={{ color: "var(--sun)" }}>Impact Report {r.label}</span></>}
        lead={`Evidence period ${r.period}. ${r.pages} pages. Read it online as a flipbook or download the PDF.`}
        img={g ? goalHero[g.n] : "/img/photos/campus-aerial.webp"}
      />

      <section className="section tight">
        <div className="wrap rp" style={g ? ({ "--g": g.color } as CSSProperties) : undefined}>
          <div className="rp-cover">
            <Image src={r.cover} alt={`Cover page of the ${r.title}`} width={600} height={849} sizes="(max-width: 700px) 80vw, 360px" priority />
          </div>
          <div className="rp-body">
            <h2 className="h-md">About this report</h2>
            <p>{r.summary}</p>
            <dl className="rp-facts">
              <div><dt>Evidence period</dt><dd>{r.period}</dd></div>
              <div><dt>Pages</dt><dd>{r.pages}</dd></div>
              <div><dt>{g ? "Goal" : "Goals"}</dt><dd>{g ? `SDG ${g.n} ${g.name}` : r.highlights.map((h) => h.code).join(", ")}</dd></div>
              <div><dt>Format</dt><dd>Flipbook and PDF</dd></div>
            </dl>
            <ReportReader year={r.year} goal={r.goal} title={r.title} pdf={r.pdf} />
            {g && r.current && <p className="rp-goal"><Link href={`/${slugOf(g.n)}`}>See all SDG {g.n} work at SRIHER on the goal page →</Link></p>}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <h2 className="h-md">{g ? "What the report covers" : "Goals in this report"}</h2>
          <ol className="rp-list">
            {r.highlights.map((h) => {
              const sub = !g ? reportFor(r.year, Number(h.code.replace("SDG ", ""))) : null;
              return (
                <li key={h.code + h.title}>
                  <b>{h.code}</b>
                  {sub ? <Link href={reportPath(sub)}>{h.title} Impact Report {r.label}</Link> : <span>{h.title}</span>}
                </li>
              );
            })}
          </ol>
          {r.thumbs.length > 0 && (
            <div className="rp-thumbs" aria-label="Sample pages">
              {r.thumbs.map((t, i) => <Image key={t} src={t} alt={`${r.title}, sample page ${i + 1}`} width={200} height={283} sizes="160px" />)}
            </div>
          )}
        </div>
      </section>

      {r.sections.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <details className="rp-full">
              <summary>Read the full text of this report{g ? ` (${r.sections.length} highlights${r.sections.some((x) => x.photos.length) ? ", with photo captions" : ""})` : ""}</summary>
              <div className="rp-full-in">
                {r.sections.map((x) => (
                  <article key={x.code + x.title} className="rp-sec">
                    <h3>{x.code}: {x.title}</h3>
                    {x.text && <p>{x.text}</p>}
                    {!g && (() => { const sub = reportFor(r.year, Number(x.code.replace("SDG ", ""))); return sub ? <p><Link href={reportPath(sub)}>Read the {sub.title} →</Link></p> : null; })()}
                    {x.photos.length > 0 && (
                      <div className="rp-figs">
                        {x.photos.map((p) => (
                          <figure key={p.src}>
                            <Image src={p.src} alt={p.alt} width={320} height={213} sizes="200px" loading="lazy" />
                            <figcaption>{p.alt}</figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                    {x.news.length > 0 && (
                      <ul className="rp-news">
                        {x.news.map((nw) => <li key={nw.url}><a href={nw.url} target="_blank" rel="noopener noreferrer">{nw.label}</a></li>)}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </details>
          </div>
        </section>
      )}

      <section className="section tight">
        <div className="wrap rp-more">
          {sameGoal.length > 0 && (
            <div>
              <h2 className="h-sm">SDG {g!.n} reports from other years</h2>
              <ul>{sameGoal.map((x) => <li key={x.slug}><Link href={reportPath(x)}>{x.title}</Link></li>)}</ul>
            </div>
          )}
          <div>
            <h2 className="h-sm">{g ? `Other goals in ${r.label}` : `Goal reports in ${r.label}`}</h2>
            <ul>
              {g && full && <li><Link href={reportPath(full)}>{full.title} (all goals)</Link></li>}
              {sameYear.map((x) => <li key={x.slug}><Link href={reportPath(x)}>{x.title}</Link></li>)}
            </ul>
          </div>
          <p><Link href="/reports">All SDG reports →</Link></p>
        </div>
      </section>
    </>
  );
}
