import Link from "next/link";
import type { Metadata } from "next";
import { goals, slugOf } from "@/data/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="section nf">
      <div className="wrap">
        <p className="eyebrow">404 · Page not found</p>
        <h1 className="h-lg">This page could not be found.</h1>
        <p className="lead">The link may be old or mistyped. These pages will take you to SRIHER&apos;s SDG work:</p>
        <div className="nf-links">
          <Link className="btn btn-red" href="/">Home</Link>
          <Link className="btn btn-ghost" href="/evidence">Evidence</Link>
          <Link className="btn btn-ghost" href="/reports">SDG reports</Link>
        </div>
        <ul className="nf-goals">
          {goals.map((g) => <li key={g.n}><Link href={`/${slugOf(g.n)}`}>SDG {g.n} · {g.name}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
