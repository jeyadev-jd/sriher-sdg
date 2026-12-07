import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({ eyebrow, title, lead, img, crumb = false }: { eyebrow: string; title: ReactNode; lead: string; img: string; crumb?: boolean }) {
  return (
    <section className="phero">
      <div className="bg"><Image src={img} alt="SRIHER campus and SDG activity" fill priority sizes="100vw" quality={70} /></div>
      <div className="wrap phero-in enter">
        {crumb && <p className="crumb"><Link href="/">Home</Link> / {eyebrow}</p>}
        <span className="eyebrow light">{eyebrow}</span>
        <h1 className="h-lg">{title}</h1>
        <p className="phero-lead">{lead}</p>
      </div>
    </section>
  );
}
