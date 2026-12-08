import Image from "next/image";
import { photoAlt } from "@/data/site";
import Link from "next/link";
import type { ReactNode } from "react";

/** `h1` is the searchable page heading (small, above); `title` is the big slogan line under it. Without `h1`, `title` is the H1. */
export default function PageHero({ eyebrow, h1, title, lead, img, crumb = false }: { eyebrow: string; h1?: string; title: ReactNode; lead: string; img: string; crumb?: boolean }) {
  return (
    <section className="phero">
      <div className="bg"><Image src={img} alt={photoAlt(img, `${eyebrow} at SRIHER, Chennai`)} fill priority sizes="100vw" quality={70} /></div>
      <div className="wrap phero-in enter">
        {crumb && <p className="crumb"><Link href="/">Home</Link> / {eyebrow}</p>}
        {h1 ? (
          <>
            <h1 className="eyebrow light phero-h1">{h1}</h1>
            <p className="h-lg">{title}</p>
          </>
        ) : (
          <>
            <span className="eyebrow light">{eyebrow}</span>
            <h1 className="h-lg">{title}</h1>
          </>
        )}
        <p className="phero-lead">{lead}</p>
      </div>
    </section>
  );
}
