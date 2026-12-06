import Image from "next/image";
import Link from "next/link";
import { goals, site, slugOf } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap grid">
        <div>
          <span style={{ display: "inline-flex" }}>
            <Image src="/img/sriher-logo-hd-white.png" alt="SRIHER" width={1600} height={181} style={{ width: 230, height: "auto" }} />
          </span>
          <p style={{ marginTop: "1rem", lineHeight: 1.7, fontSize: ".92rem", maxWidth: "44ch" }}>
            {site.university} (Deemed to be University), Porur, Chennai. NAAC A++, UGC Category I.
          </p>
          <div className="icons">
            {goals.map((g) => (
              <Link key={g.n} href={`/${slugOf(g.n)}`} aria-label={`SDG ${g.n}`} style={{ padding: 0 }}>
                <Image src={g.icon} alt="" width={38} height={38} />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4>Goals</h4>
          {goals.map((g) => (
            <Link key={g.n} href={`/${slugOf(g.n)}`}>SDG {g.n} · {g.name}</Link>
          ))}
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/about">About</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/campus">Sustainable campus</Link>
          <Link href="/learning">Learning &amp; research</Link>
          <Link href="/recognition">Recognition &amp; partners</Link>
          <Link href="/stories">Stories</Link>
          <Link href="/evidence">Evidence &amp; reports</Link>
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/sriher-sdg-report-2025-26.pdf`} download>Download report (PDF)</a>
        </div>
        <div>
          <h4>SRIHER</h4>
          <a href="https://sriramachandra.edu/" target="_blank" rel="noopener noreferrer">sriramachandra.edu</a>
          <a href="https://sriramachandra.edu/national-service-scheme/" target="_blank" rel="noopener noreferrer">National Service Scheme</a>
          <a href="https://sriramachandra.edu/contact/" target="_blank" rel="noopener noreferrer">Contact</a>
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
