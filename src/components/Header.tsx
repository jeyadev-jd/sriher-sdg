"use client";

import Image from "next/image";
import Link from "next/link";
import { yearReports as yearBooks } from "@/lib/year-reports";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { evidenceTotal, goalCountWord, goals, shortName, slugOf, tagline } from "@/data/site";

const links = [
  { href: "/campus", label: "Campus" },
  { href: "/learning", label: "Learning" },
  { href: "/impact", label: "Impact" },
];
const more = [
  { href: "/stories", label: "Stories", d: "News of SDG action at SRIHER" },
  { href: "/about", label: "About", d: "Our approach and how we report" },
  { href: "/recognition", label: "Recognition", d: "Accreditations, awards, MoUs" },
  { href: "/evidence", label: "Evidence & reports", d: "All evidence files, searchable" },
  { href: "/contact", label: "Contact us", d: "Phone, email and address of SRIHER" },
];
const all = [...links, ...more];

export const openBook = (goal?: number) => window.dispatchEvent(new CustomEvent("open-book", { detail: { goal } }));

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const mt = useRef<number>(0);
  const bar = useRef<HTMLDivElement>(null);
  const t = useRef<number>(0);

  useEffect(() => {
    setOpen(false);
    setMega(false);
    setMoreOpen(false);
  }, [path]);

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: PointerEvent) => { if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMoreOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [moreOpen]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = !solid && !open && !mega && (path === "/" || path.startsWith("/sdg-") || all.some((l) => l.href === path));
  const enter = () => { clearTimeout(t.current); setMega(true); };
  const leave = () => { t.current = window.setTimeout(() => setMega(false), 160); };
  const goalActive = path.startsWith("/sdg-");

  return (
    <>
      <div className="progress" ref={bar} aria-hidden />
      <header className={`hdr ${onDark ? "dark" : "light"}`}>
        <div className="wrap hdr-bar">
          <div className="hdr-brand">
            <a href="https://sriramachandra.edu/" aria-label="Sri Ramachandra main website">
            <Image src={onDark ? "/img/sriher-logo-hd-white.webp" : "/img/sriher-logo-hd.webp"} alt="Sri Ramachandra Institute of Higher Education and Research" width={1582} height={181} priority />
            </a>
            <Link href="/" className="hdr-tag" aria-label="SDG Impact home">SDG<br />Impact</Link>
          </div>

          <nav className="hdr-nav" aria-label="Main">
            <Link href="/" aria-current={path === "/" ? "page" : undefined}>Home</Link>
            <div className="hdr-dd" onMouseEnter={enter} onMouseLeave={leave}>
              <button aria-expanded={mega} aria-haspopup="true" onClick={() => setMega((m) => !m)} className={goalActive ? "active" : ""}>
                Our Goals <i className={`chev ${mega ? "up" : ""}`} />
              </button>
            </div>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
            ))}
            <div
              ref={moreRef}
              className={`hdr-more hdr-dd ${moreOpen ? "open" : ""}`}
              onMouseEnter={() => { clearTimeout(mt.current); setMega(false); setMoreOpen(true); }}
              onMouseLeave={() => { mt.current = window.setTimeout(() => setMoreOpen(false), 250); }}
            >
              <button aria-haspopup="true" aria-expanded={moreOpen} onClick={() => setMoreOpen((o) => !o)} className={more.some((m) => m.href === path) ? "active" : ""}>More <i className={`chev ${moreOpen ? "up" : ""}`} /></button>
              <div className="hdr-more-menu">
                {more.map((m) => <Link key={m.href} href={m.href} onClick={() => setMoreOpen(false)}>{m.label}<small>{m.d}</small></Link>)}
              </div>
            </div>
          </nav>

          <div className="hdr-cta">
            <div className="hdr-rep">
            <Link className={`hdr-book ${path.startsWith("/reports") ? "on" : ""}`} href="/reports">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2 4h6a4 4 0 014 4v12a3 3 0 00-3-3H2zM22 4h-6a4 4 0 00-4 4v12a3 3 0 013-3h7z" /></svg>
              SDG Reports
            </Link>
            <div className="hdr-rep-menu" role="menu" aria-label="SDG Impact Reports">
              {yearBooks.map((r) => (
                <Link key={r.year} href={r.href} role="menuitem">
                  <b>Impact Report {r.label}</b><small>{r.period}{r.current ? " · Current" : ""}</small>
                </Link>
              ))}
              <Link href="/reports" role="menuitem" className="all"><b>All reports &amp; goal books →</b></Link>
            </div>
            </div>
            <a className="hdr-contact" href="https://sriramachandra.edu/">Main site ↗</a>
            <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <div><span /><span /><span /></div>
            </button>
          </div>
        </div>

        <div className={`mega ${mega ? "open" : ""}`} onMouseEnter={enter} onMouseLeave={leave} inert={!mega}>
          <div className="wrap mega-in">
            <div className="mega-intro">
              <span className="eyebrow">{goalCountWord[0].toUpperCase() + goalCountWord.slice(1)} goals · 2025–26</span>
              <p>SRIHER reports on seven UN Sustainable Development Goals, with verified activity and {evidenceTotal} evidence documents.</p>
              <Link href="/evidence" className="btn btn-navy">All evidence <span className="arrow">→</span></Link>
            </div>
            <div className="mega-grid">
              {goals.map((g) => (
                <Link key={g.n} href={`/${slugOf(g.n)}`} className="mega-item" style={{ "--g": g.color } as CSSProperties}>
                  <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={52} height={52} />
                  <span>
                    <b>SDG {g.n} · {g.name}</b>
                    <small>{tagline[g.n]}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      <nav className={`drawer ${open ? "open" : ""}`} aria-label="Mobile" inert={!open}>
        <Link href="/">Home</Link>
        <span className="drawer-label">Our goals</span>
        <div className="drawer-goals">
          {goals.map((g) => (
            <Link key={g.n} href={`/${slugOf(g.n)}`} style={{ "--g": g.color } as CSSProperties}>
              <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={40} height={40} />
              <span>SDG {g.n}<small>{shortName[g.n]}</small></span>
            </Link>
          ))}
        </div>
        <span className="drawer-label">Explore</span>
        <div className="drawer-links">
          {all.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </div>
        <span className="drawer-label">Impact reports</span>
        <div className="drawer-links drawer-years">
          {yearBooks.map((r, i) => <Link key={r.year} href={r.href}><b>{r.label}</b><span>{i === 0 ? "Current report" : "Impact Report"}</span></Link>)}
        </div>
        <div className="drawer-foot">
          <a className="drawer-main" href="https://sriramachandra.edu/">sriramachandra.edu ↗</a>
          <Link className="btn btn-red" href="/reports" onClick={() => setOpen(false)}>SDG Reports</Link>
        </div>
      </nav>
    </>
  );
}
