import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { goals, shortName, site, slugOf } from "@/data/site";
import { yearReports as yearBooks } from "@/lib/year-reports";

/** SRIHER's official accounts, as linked from sriramachandra.edu */
const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/SRIHER.Official/", color: "#1877f2", d: "M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5V12h2.8v9.8H14V12h2.8l.4-3.5H14z" },
  { name: "Instagram", href: "https://www.instagram.com/sriher.official/", color: "#e1306c", d: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 8.2c-.1-1.6-.4-3-1.6-4.2-1.2-1.2-2.6-1.5-4.2-1.6-1.6-.1-6.6-.1-8.2 0-1.6.1-3 .4-4.2 1.6S2.2 6.6 2.1 8.2c-.1 1.6-.1 6.6 0 8.2.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.6.1 8.2 0 1.6-.1 3-.4 4.2-1.6 1.2-1.2 1.5-2.6 1.6-4.2.1-1.6.1-6.6 0-8.2zm-2.1 10a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.9.4s-4.6.1-5.9-.4a3.3 3.3 0 0 1-1.9-1.9c-.5-1.3-.4-4.4-.4-5.9s-.1-4.6.4-5.9a3.3 3.3 0 0 1 1.9-1.9c1.3-.5 4.4-.4 5.9-.4s4.6-.1 5.9.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.9s.1 4.6-.4 5.9z" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UC3c7OTHOy2wT3grS0aVtl6Q", color: "#ff0000", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z" },
  { name: "LinkedIn", href: "https://in.linkedin.com/school/sriher-official/", color: "#0a66c2", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap grid ft-grid">
        <div>
          <span style={{ display: "inline-flex" }}>
            <Image src="/img/sriher-logo-hd-white.webp" alt="Sri Ramachandra Institute of Higher Education and Research logo" width={1582} height={181} style={{ width: 230, height: "auto" }} />
          </span>
          <p style={{ marginTop: "1rem", lineHeight: 1.7, fontSize: ".92rem", maxWidth: "44ch" }}>
            {site.university} (Deemed to be University), Porur, Chennai. NAAC A++, UGC Category I.
          </p>
          <div className="icons">
            {goals.map((g) => (
              <Link key={g.n} href={`/${slugOf(g.n)}`} aria-label={`SDG ${g.n}`} style={{ padding: 0 }}>
                <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={38} height={38} />
              </Link>
            ))}
          </div>
          <div className="social" aria-label="SRIHER on social media">
            {SOCIAL.map((x) => (
              <a key={x.name} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={`SRIHER on ${x.name}`} title={x.name} style={{ "--c": x.color } as CSSProperties}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={x.d} fill="currentColor" /></svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="ft-h">Goals</p>
          {goals.map((g) => (
            <Link key={g.n} href={`/${slugOf(g.n)}`} title={`SDG ${g.n}: ${g.name}`}>SDG {g.n} · <span className="ft-long">{g.name}</span><span className="ft-short">{shortName[g.n]}</span></Link>
          ))}
        </div>
        <div>
          <p className="ft-h">Explore</p>
          <Link href="/about">About</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/campus">Sustainable campus</Link>
          <Link href="/learning">Learning &amp; research</Link>
          <Link href="/recognition">Recognition &amp; partners</Link>
          <Link href="/stories">Stories</Link>
          <Link href="/evidence">Evidence &amp; reports</Link>
        </div>
        <div>
          <p className="ft-h">Reports</p>
          {yearBooks.map((r) => (
            <a key={r.year} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${r.pdf}`} download><span className="ft-long">Download </span>{r.label} PDF</a>
          ))}
          <Link href="/reports">All SDG reports</Link>
        </div>
        <div>
          <p className="ft-h">SRIHER</p>
          <a href="https://sriramachandra.edu/" target="_blank" rel="noopener noreferrer">sriramachandra.edu</a>
          <a href="https://sriramachandra.edu/national-service-scheme/" target="_blank" rel="noopener noreferrer">National Service Scheme</a>
          <Link href="/contact">Contact</Link>
          <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener noreferrer">UN Sustainable Development Goals</a>
        </div>
      </div>
      <div className="wrap base">
        <span>© {new Date(2026, 0).getFullYear()} {site.university}</span>
        <span>Reporting period: {site.period}</span>
      </div>
    </footer>
  );
}
