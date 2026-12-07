import Image from "next/image";
import type { CSSProperties } from "react";
import archive from "@/data/archive.json";
import { getGoal, goalHero, goals } from "@/data/site";
import { Foot, ReportCover, type PageDef } from "./Book";

type Link = { label: string; url: string };
type Source = { label: string; url: string; date: string };
type Evidence = { name: string; type: string; pages: number };
type Item = { ar?: number[]; px?: number[]; code: string; title: string; text: string; photos: string[]; links: Link[]; sources?: Source[]; evidence?: Evidence[]; points?: string[] };
type Report = { lead: string; items: Item[] };
type Year = { year: number; label: string; period: string };

const reports = archive.reports as Record<string, Record<string, Report>>;
export const archiveYears = archive.years as Year[];

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Previous-year reports available for a goal, newest first. */
export function archiveFor(goal: number) {
  return archiveYears
    .filter((y) => reports[String(y.year)]?.[String(goal)])
    .map((y) => {
      const r = reports[String(y.year)][String(goal)];
      return {
        ...y,
        lead: r.lead,
        indicators: r.items.length,
        photos: r.items.reduce((n, i) => n + i.photos.length, 0),
        links: r.items.reduce((n, i) => n + (i.sources?.length ?? 0), 0),
        documents: r.items.reduce((n, i) => n + (i.evidence?.length ?? 0), 0),
        cover: (r as { cover?: string }).cover ?? goalHero[goal],
        // one photo from each of the first few indicators that have photos, for a quick look
        glimpse: r.items.filter((i) => i.photos[0]).map((i) => i.photos[0]).slice(1, 5),
        pdf: `/reports/sriher-sdg-${goal}-report-${y.year}.pdf`,
      };
    });
}

/** Goals with a report in a previous-year edition. */
export function editionGoals(year: number) {
  return goals.filter((g) => reports[String(year)]?.[String(g.n)]).map((g) => g.n);
}

/** Pages for one goal's report: divider, contents, one page per indicator, evidence index. */
function goalChapter(goal: number, year: number, offset: number, kp: string): PageDef[] {
  const g = getGoal(goal)!;
  const y = archiveYears.find((x) => x.year === year)!;
  const r = reports[String(year)][String(goal)];
  const label = `SDG ${goal} · SDG ${year} report`;
  const pages: PageDef[] = [];
  const at: Record<string, number> = {};
  const cover = archiveFor(goal).find((a) => a.year === year)!.cover;

  pages.push({
    key: kp + "div",
    goal,
    color: g.color,
    render: () => (
      <div className="pg pg-div pg-arch">
        <div className="img"><Image src={cover} alt="SDG report cover photo, SRIHER" fill sizes="50vw" /></div>
        <div className="in">
          <span className="arch-yr">SDG {year} report</span>
          <div className="ic"><Image src={g.icon} alt={`SDG ${goal} icon`} fill sizes="80px" /></div>
          <div className="n">{goal}</div>
          <h2>{g.name}</h2>
          <p className="div-intro">{r.lead}</p>
          <p className="div-un">Evidence period {y.period} · Submitted to THE Impact Rankings {year}</p>
        </div>
      </div>
    ),
  });

  const tocIndex = pages.length;
  pages.push({ key: kp + "toc", render: () => null });

  // Each indicator is a spread, as in the main report book: write-up on the left page,
  // photos (main photo and small images) or key facts on the facing page.
  r.items.forEach((it, i) => {
    at[it.code] = offset + pages.length;
    const main = it.photos[0];
    const links = (it.sources ?? []).map((s) => ({ label: `News · ${fmtDate(s.date)}`, url: s.url }));
    // best one or two photos: highest resolution first, small/thumbnail images dropped
    const ranked = it.photos
      .map((p, k) => ({ p, k, ar: it.ar?.[k] ?? 1.33, px: it.px?.[k] ?? 0 }))
      .filter((x) => x.px === 0 || x.px >= 250000);
    const imgs = (ranked.length ? ranked : it.photos.map((p, k) => ({ p, k, ar: 1.33, px: 0 })))
      .sort((a, b) => b.px - a.px)
      .slice(0, 6)
      .map((x) => x.p);
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const arOf = (p: string) => it.ar?.[it.photos.indexOf(p)] ?? 1.33;
    // Layout decided per indicator from its own text length and photo shapes (A4 page,
    // content box about 667 x 880 px at the standard text size).
    const W = 667, H = 880;
    const textH = 120 + Math.ceil(it.text.length / 62) * 40;
    const leadH = imgs.length ? W / arOf(imgs[0]) : 0;
    // a tall, important photo (collage/portrait) gets its own page when the text is long
    const split = false;
    // rows: two portraits side by side, landscapes one per row
    const rowsOf = (list: string[]) => {
      const out: string[][] = [];
      for (const p of list) {
        const prev = out[out.length - 1];
        if (prev && prev.length === 1 && arOf(prev[0]) < 1.1 && arOf(p) < 1.1) prev.push(p);
        else out.push([p]);
      }
      return out;
    };
    const photoRow = (list: string[]) => (
      <div className="ao-ph">
        {rowsOf(list).map((row, ri) => (
          <div className="ao-row" key={ri}>
            {row.map((p) => (
              <div key={p} style={{ flex: `${arOf(p) * 100} 1 0`, aspectRatio: String(arOf(p)) }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}${p}`} alt={it.title} />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
    const linkRow = links.length > 0 && (
      <div className="codes">
        {links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
        ))}
      </div>
    );
    const facts = (it.points?.length ?? 0) > 0 && (
      <div className="ao-facts">
        <b>Key facts</b>
        <ul>{(it.points ?? []).map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    );
    const head = (
      <>
        <span className="eb">SDG {goal} · Indicator {it.code} · {y.period}</span>
        <h3>{it.title}</h3>
      </>
    );
    if (split) {
      pages.push({
        key: `${kp}in-${i}-ph`,
        goal,
        color: g.color,
        render: (no) => (
          <div className="pg pg-text pg-arch-one pg-arch-photo" style={{ "--g": g.color } as CSSProperties}>
            {head}
            {photoRow(imgs.slice(0, 1))}
            <Foot no={no} label={label} />
          </div>
        ),
      });
    }
    pages.push({
      key: `${kp}in-${i}`,
      goal,
      color: g.color,
      render: (no) => (
        <div className={`pg pg-text pg-arch-one${split ? " pg-textfirst" : ""}`} style={{ "--g": g.color } as CSSProperties}>
          {split ? <span className="eb">SDG {goal} · Indicator {it.code}</span> : head}
          {split && <h3>{it.title}</h3>}
          {imgs.length > (split ? 1 : 0) && photoRow(split ? imgs.slice(1) : imgs)}
          <p>{it.text}</p>
          {(split || imgs.length === 0) && facts}
          {linkRow}
          <Foot no={no} label={label} />
        </div>
      ),
    });
  });

  pages[tocIndex] = {
    key: kp + "toc",
    goal,
    color: g.color,
    render: (no, go) => (
      <div className={`pg pg-toc ${r.items.length > 9 ? "dense" : ""}`}>
        <span className="eb">SDG {goal} · SDG {year} report · {y.period}</span>
        <h2>{r.items.length} indicators</h2>
        <ol>
          {r.items.map((it) => (
            <li key={it.code}>
              <button onClick={() => go(at[it.code])}>
                <b className="toc-code">{it.code}</b>
                {it.title}
                <span className="p">{at[it.code] + 1}</span>
              </button>
            </li>
          ))}
        </ol>
        <Foot no={no} label={label} />
      </div>
    ),
  };

  return pages;
}

function aboutPage(key: string, year: number, period: string): PageDef {
  return {
    key,
    render: (no) => (
      <div className="pg pg-about-arch">
        <span className="eb">About this report</span>
        <h3>How this report was put together</h3>
        <p>This book summarises the evidence Sri Ramachandra Institute of Higher Education and Research submitted to THE Impact Rankings {year}, covering activity from {period}.</p>
        <p>Each indicator page gives the THE indicator code, a short write-up drawn from the submitted documents, photographs from that period, and, where available, links to SRIHER news from the same period.</p>
        <p>Figures are as submitted. Current work, July 2025 – June 2026, is reported on the SDG goal pages of this site.</p>
        <Foot no={no} label={`SDG ${year} report`} />
      </div>
    ),
  };
}

function backPage(key: string, title: string, year: number, period: string): PageDef {
  return {
    key,
    render: () => (
      <div className="pg pg-back">
        <Image src="/img/sriher-logo-hd.png" alt="Sri Ramachandra Institute of Higher Education and Research logo" width={1582} height={181} style={{ width: "70%", height: "auto" }} />
        <h2>{title}</h2>
        <p>Evidence submitted to THE Impact Rankings {year}, covering {period}.</p>
        <p>sriramachandra.edu</p>
      </div>
    ),
  };
}

/** Flipbook pages for one goal's report in one previous year. */
export function buildArchivePages(goal: number, year: number): { pages: PageDef[]; chapter: Record<number, number> } {
  const g = getGoal(goal)!;
  const y = archiveYears.find((x) => x.year === year)!;
  const pages: PageDef[] = [];
  pages.push({
    key: "cover",
    render: () => (
      <ReportCover
        photo="/img/photos/campus-aerial.webp"
        badge={`${Number(year) - 2}–${String(Number(year) - 1).slice(2)}`}
        line={y.period}
        goalNs={[goal]}
      />
    ),
  });
  pages.push(...goalChapter(goal, year, pages.length, ""));
  if (pages.length % 2 === 0) pages.push(aboutPage("about", year, y.period));
  pages.push(backPage("back", `SDG ${goal} · ${year}`, year, y.period));
  return { pages, chapter: {} };
}

/** One flipbook holding every goal's report for a previous-year edition. */
export function buildEditionPages(year: number): { pages: PageDef[]; chapter: Record<number, number> } {
  const y = archiveYears.find((x) => x.year === year)!;
  const ns = editionGoals(year);
  const pages: PageDef[] = [];
  const chapter: Record<number, number> = {};
  const label = `SDG ${year} report`;

  pages.push({
    key: "ed-cover",
    render: () => (
      <ReportCover
        photo="/img/photos/campus-aerial.webp"
        badge={`${Number(year) - 2}–${String(Number(year) - 1).slice(2)}`}
        line={y.period}
        goalNs={ns}
      />
    ),
  });
  pages.push({ key: "ed-toc", render: () => null });

  pages.push(aboutPage("ed-about", year, y.period));
  ns.forEach((n) => {
    chapter[n] = pages.length;
    pages.push(...goalChapter(n, year, pages.length, `g${n}-`));
  });

  pages[1] = {
    key: "ed-toc",
    render: (no, go) => (
      <div className="pg pg-toc">
        <span className="eb">{label} · {y.period}</span>
        <h2>Contents</h2>
        <ol>
          {ns.map((n) => {
            const g = getGoal(n)!;
            return (
              <li key={n}>
                <button onClick={() => go(chapter[n])}>
                  <b className="toc-code" style={{ color: g.color }}>SDG {n}</b>
                  {g.name}
                  <span className="p">{chapter[n] + 1}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="ed-note">Each goal section summarises the evidence SRIHER submitted to THE Impact Rankings {year}.</p>
        <Foot no={no} label={label} />
      </div>
    ),
  };

  if (pages.length % 2 === 0) pages.push({ key: "ed-end", render: () => <div className="pg" /> });
  pages.push(backPage("ed-back", `SDG ${year} Report`, year, y.period));
  return { pages, chapter };
}
