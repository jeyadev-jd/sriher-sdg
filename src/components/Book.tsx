"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { goals, site, shortName, tagline, goalHero } from "@/data/site";
import { extraKeywords, targets } from "@/data/targets";

type PageDef = { key: string; goal?: number; color?: string; render: (no: number, go: (p: number) => void) => ReactNode };

export function buildPages(): { pages: PageDef[]; chapter: Record<number, number> } {
  const pages: PageDef[] = [];
  const chapter: Record<number, number> = {};

  pages.push({
    key: "cover",
    render: () => (
      <div className="pg pg-cover">
        <div className="cv-photo">
          <Image src="/img/photos/campus-aerial.webp" alt="Aerial view of the SRIHER campus, Porur" fill sizes="50vw" />
          <span className="cv-year">2025–26</span>
        </div>
        <div className="cv-stripe">{goals.map((g) => <i key={g.n} style={{ background: g.color }} />)}</div>
        <div className="cv-body">
          <Image className="cv-logo" src="/img/sriher-logo-hd.png" alt="Sri Ramachandra Institute of Higher Education and Research" width={1582} height={181} />
          <span className="cv-kicker">Sustainable Development Goals</span>
          <h1>Impact <em>Report</em></h1>
          <p>Verified activity across seven goals · {site.period}</p>
          <div className="cv-goals">
            {goals.map((g) => (
              <span key={g.n} style={{ color: g.color }}>
                <Image src={g.icon} alt={`SDG ${g.n}`} width={30} height={30} />
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  });

  pages.push({
    key: "about",
    render: (no) => (
      <div className="pg">
        <span className="eb">About this report</span>
        <h2>Health for all, <span className="accent">action for the planet.</span></h2>
        {site.about.map((p) => <p key={p.slice(0, 20)} style={{ marginBottom: ".8em" }}>{p}</p>)}
        <div className="pg-stats">
          {site.stats.slice(0, 4).map((s) => (
            <div key={s.label}><b>{s.value.toLocaleString("en-IN")}{s.suffix}</b><span>{s.label}</span></div>
          ))}
        </div>
        <Foot no={no} label="SDG · SRIHER Impact Report 2025–26" />
      </div>
    ),
  });

  const tocIndex = pages.length;
  pages.push({ key: "toc", render: () => null }); // filled below once chapter pages are known

  for (const g of goals) {
    chapter[g.n] = pages.length;
    pages.push({
      key: `div-${g.n}`,
      goal: g.n,
      color: g.color,
      render: () => (
        <div className="pg pg-div">
          <div className="img"><Image src={goalHero[g.n]} alt="" fill sizes="50vw" /></div>
          <div className="in">
            <div className="ic"><Image src={g.icon} alt={`SDG ${g.n}`} fill sizes="80px" /></div>
            <div className="n">{g.n}</div>
            <h2>{g.name}</h2>
            <p className="div-intro">{g.intro}</p>
            <div className="div-kw">
              {(extraKeywords[g.n] ?? []).slice(0, 8).map((k) => <span key={k}>{k}</span>)}
            </div>
            <div className="div-tg">
              <b>UN targets</b> {(targets[g.n] ?? []).map(([t]) => t).join(" · ")}
            </div>
            <p className="div-un">{tagline[g.n]}</p>
          </div>
        </div>
      ),
    });
    g.sections.forEach((s, i) => {
      const no2 = String(i + 1).padStart(2, "0");
      const size = s.brief.length > 1050 ? "xl" : s.brief.length > 800 ? "long" : s.brief.length > 520 ? "mid" : undefined;
      // Spread: photos on one page, full text and evidence on the facing page.
      if (s.photos[0]) {
        pages.push({
          key: `s-${g.n}-${i}-ph`,
          goal: g.n,
          color: g.color,
          render: (no) => (
            <div className="pg pg-photos">
              <span className="eb">SDG {g.n} · {no2}</span>
              <div className="ph big">
                <Image src={s.photos[0].src} alt={s.photos[0].label} fill sizes="(max-width: 700px) 90vw, 40vw" />
                <small>{s.photos[0].label}</small>
              </div>
              {s.photos.length > 1 && (
                <div className="ph-grid">
                  {s.photos.slice(1, 7).map((p) => (
                    <div key={p.src}><Image src={p.src} alt={p.label} fill sizes="14vw" /></div>
                  ))}
                </div>
              )}
              {s.photos.length > 7 && <p className="ph-more">+{s.photos.length - 7} more photos on the website</p>}
              <Foot no={no} label={`SDG ${g.n} · ${g.name}`} />
            </div>
          ),
        });
      }
      pages.push({
        key: `s-${g.n}-${i}`,
        goal: g.n,
        color: g.color,
        render: (no) => (
          <div className="pg pg-text">
            {!s.photos[0] && (
              <div className="ph-none">
                <Image src={g.icon} alt="" width={70} height={70} />
                <b>{no2}</b>
              </div>
            )}
            <span className="eb">SDG {g.n} · Highlight {no2}</span>
            <h3>{s.title}</h3>
            <p className={size}>{s.brief}</p>
            <div className="codes">
              {s.evidence.map((e) => (
                <a key={e.code + e.url} href={e.url} target="_blank" rel="noopener noreferrer">Evidence {e.code} ↗</a>
              ))}
            </div>
            <Foot no={no} label={`SDG ${g.n} · ${g.name}`} />
          </div>
        ),
      });
    });
  }

  pages[tocIndex] = {
    key: "toc",
    render: (no, go) => (
      <div className="pg pg-toc">
        <span className="eb">Contents</span>
        <h2>Seven goals, one campus.</h2>
        <ol>
          {goals.map((g) => (
            <li key={g.n}>
              <button onClick={() => go(chapter[g.n])}>
                <Image src={g.icon} alt="" width={30} height={30} />
                SDG {g.n} · {g.name}
                <span className="p">{chapter[g.n] + 1}</span>
              </button>
            </li>
          ))}
        </ol>
        <Foot no={no} label="SDG · SRIHER Impact Report 2025–26" />
      </div>
    ),
  };

  // back cover lands on a left page in spread view
  if (pages.length % 2 === 0) pages.push({ key: "blank", render: () => <div className="pg" /> });
  pages.push({
    key: "back",
    render: () => (
      <div className="pg pg-back">
        <Image src="/img/sdg-wheel.png" alt="" width={90} height={90} />
        <h2>Thank you</h2>
        <p>Every figure in this book is verified against the evidence submitted for THE Impact Rankings.</p>
        <p>sriramachandra.edu</p>
      </div>
    ),
  });
  return { pages, chapter };
}

export default function Book({ startGoal, onClose }: { startGoal?: number; onClose: () => void }) {
  const { pages, chapter } = useMemo(buildPages, []);
  const stage = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 0, h: 0, single: false });
  const [flipped, setFlipped] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [fs, setFs] = useState(false);

  // layout: A4 pages, spread on wide screens, single page on phones
  useEffect(() => {
    const el = stage.current!;
    const fit = () => {
      const W = el.clientWidth - 16;
      const H = el.clientHeight - 16;
      const single = W < 760 || W / H < 1.05;
      const ratio = 1.414;
      let pw = single ? Math.min(W, H / ratio) : Math.min(W / 2, H / ratio);
      pw = Math.floor(pw);
      setDim({ w: single ? pw : pw * 2, h: Math.floor(pw * ratio), single });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // leaves: two pages per leaf in spread view, one in single view
  const leaves = useMemo(() => {
    if (dim.single) return pages.map((p, i) => ({ front: i, back: -1 }));
    const out: { front: number; back: number }[] = [];
    for (let i = 0; i < pages.length; i += 2) out.push({ front: i, back: i + 1 < pages.length ? i + 1 : -1 });
    return out;
  }, [pages, dim.single]);

  const pageToFlip = useCallback((p: number) => (dim.single ? p : Math.ceil(p / 2)), [dim.single]);
  const maxFlip = dim.single ? leaves.length - 1 : leaves.length;

  // open at the current goal's chapter
  const started = useRef(false);
  useEffect(() => {
    if (started.current || !dim.w) return;
    started.current = true;
    if (startGoal && chapter[startGoal] !== undefined) {
      const target = pageToFlip(chapter[startGoal]);
      setTimeout(() => setFlipped(target), 450);
    }
  }, [dim.w, startGoal, chapter, pageToFlip]);

  const go = useCallback(
    (target: number) => {
      const t = Math.max(0, Math.min(maxFlip, target));
      if (t === flipped) return;
      setTurning(t > flipped ? flipped : t);
      window.setTimeout(() => setTurning(null), 900);
      setFlipped(t);
    },
    [maxFlip, flipped],
  );
  const next = useCallback(() => go(flipped + 1), [go, flipped]);
  const prev = useCallback(() => go(flipped - 1), [go, flipped]);
  const goPage = useCallback((p: number) => go(pageToFlip(p)), [go, pageToFlip]);

  const close = useCallback(() => {
    setClosing(true);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    window.setTimeout(onClose, 330);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Escape") close();
    };
    const onFs = () => setFs(!!document.fullscreenElement);
    onFs();
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    const ov = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      document.body.style.overflow = ov;
    };
  }, [next, prev, close]);

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  // swipe
  const start = useRef<{ x: number; y: number } | null>(null);
  const onDown = (e: React.PointerEvent) => (start.current = { x: e.clientX, y: e.clientY });
  const onUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - s.y)) (dx < 0 ? next : prev)();
  };

  // visible page numbers (for counter + chapter highlight)
  const shown = dim.single ? [flipped] : [leaves[flipped - 1]?.back ?? -1, leaves[flipped]?.front ?? -1].filter((x) => x >= 0);
  const curPage = shown[shown.length - 1] ?? 0;
  const curGoal = pages[curPage]?.goal ?? pages[shown[0]]?.goal;

  const near = (leafIdx: number) => Math.abs(leafIdx - flipped) <= 3;
  const face = (p: number) => {
    if (p < 0) return null;
    const d = pages[p];
    return (
      <div style={{ "--g": d.color } as CSSProperties} className="pg-wrap">
        {d.render(p + 1, goPage)}
      </div>
    );
  };

  // closed book sits centred: shift so the cover is in the middle
  const shift = dim.single ? 0 : flipped === 0 ? -dim.w / 4 : flipped === leaves.length ? dim.w / 4 : 0;

  return (
    <div className={`bk-overlay ${closing ? "closing" : ""}`} role="dialog" aria-modal="true" aria-label="SDG report book">
      <div className="bk-top">
        <div className="t">
          <Image src="/img/sdg-wheel.png" alt="" width={28} height={28} />
          <span>SRIHER Sustainable Development Report · {site.period}</span>
        </div>
        <div className="bk-tools">
          <button onClick={prev} disabled={flipped === 0} aria-label="Previous page"><Ico d="M15 18l-6-6 6-6" /></button>
          <button onClick={next} disabled={flipped >= maxFlip} aria-label="Next page"><Ico d="M9 18l6-6-6-6" /></button>
          <button onClick={() => go(0)} aria-label="Back to cover"><Ico d="M3 12l9-9 9 9M5 10v10h14V10" /></button>
          <a className="bk-dl" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/sriher-sdg-report-2025-26.pdf`} download aria-label="Download PDF"><Ico d="M12 4v11M7 10l5 5 5-5M5 20h14" /><span>PDF</span></a>
          <button onClick={toggleFs} aria-label={fs ? "Exit full screen" : "Full screen"}>
            <Ico d={fs ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
          </button>
          <button onClick={close} aria-label="Close book"><Ico d="M6 6l12 12M18 6L6 18" /></button>
        </div>
      </div>

      <div className="bk-stage" ref={stage} onPointerDown={onDown} onPointerUp={onUp}>
        {dim.w > 0 && (
          <div
            className={`bk-book ${dim.single ? "single" : ""}`}
            style={{ width: dim.w, height: dim.h, fontSize: (dim.single ? dim.w : dim.w / 2) / 24, transform: `translateX(${shift}px)`, transition: "transform 1s var(--ease)" }}
          >
            <div className="shadow" />
            {leaves.map((l, i) => {
              const isFlipped = i < flipped;
              const z = turning === i ? 300 : isFlipped ? i + 1 : leaves.length - i + 1;
              return (
                <div
                  key={`${dim.single ? "s" : "d"}-${i}`}
                  className={`bk-leaf ${isFlipped ? "flipped" : ""} ${turning === i ? "turning" : ""}`}
                  style={{ zIndex: z }}
                >
                  <div className="bk-face front">{near(i) && face(l.front)}</div>
                  <div className="bk-face back">{near(i) && face(l.back)}</div>
                </div>
              );
            })}
            {!dim.single && <div className="spine" style={{ opacity: flipped === 0 || flipped === leaves.length ? 0 : 1 }} />}
            <button className="bk-hit l" onClick={prev} aria-label="Previous page" tabIndex={-1} />
            <button className="bk-hit r" onClick={next} aria-label="Next page" tabIndex={-1} />
          </div>
        )}
        <span className="bk-hint">{dim.single ? "Swipe to turn pages" : "Click the page edges or use ← → keys"}</span>
      </div>

      <div className="bk-bottom">
        <div className="bk-chapters">
          {goals.map((g) => (
            <button key={g.n} className={curGoal === g.n ? "on" : ""} onClick={() => goPage(chapter[g.n])}>
              <Image src={g.icon} alt="" width={22} height={22} />
              {shortName[g.n]}
            </button>
          ))}
        </div>
        <label className="bk-range">
          <span>{shown.map((p) => p + 1).join("–")}</span>
          <input type="range" min={0} max={maxFlip} value={flipped} onChange={(e) => go(Number(e.target.value))} aria-label="Page" />
          <span>{pages.length}</span>
        </label>
      </div>
    </div>
  );
}

function Foot({ no, label }: { no: number; label: string }) {
  return (
    <div className="pg-foot">
      <Image className="pf-logo" src="/img/sriher-emblem-hd.png" alt="" width={300} height={176} />
      <span className="pf-line" />
      <span className="pf-txt">{label}</span>
      <span className="pf-no">{no}</span>
    </div>
  );
}

function Ico({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

