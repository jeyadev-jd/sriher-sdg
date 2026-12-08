import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta, storiesLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import type { CSSProperties } from "react";
import PageHero from "@/components/PageHero";
import stories from "@/data/stories.json";
import { getGoal } from "@/data/site";

export const metadata: Metadata = pageMeta({
  path: "/stories",
  title: "SDG stories & news",
  description: "News and stories of SDG action at SRIHER: lake clean-ups, health camps, Women's Day, Environment Day, international partnerships and more.",
  image: "/img/photos/13-1-web0.webp",
  keywords: ["SDG news","university sustainability stories","NSS lake clean-up"],
});

export default function Stories() {
  return (
    <>
      <JsonLd data={storiesLd()} />
      <PageHero eyebrow="Stories" title={<>Stories of <span style={{ color: "var(--sun)" }}>change.</span></>} lead="SDG action at SRIHER: health camps, lake clean-ups, climate awareness, women's empowerment and global partnerships. Each story opens on sriramachandra.edu." img="/img/photos/13-1-web0.webp" />
      <section className="section tight">
        <h2 className="sr-only">SDG stories from SRIHER</h2>
        <div className="wrap story-grid">
          {stories.map((s, i) => {
            const g = getGoal(s.goal)!;
            return (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={`stc rv ${i === 0 ? "big" : ""}`} style={{ "--g": g.color, "--d": `${(i % 3) * 0.07}s` } as CSSProperties}>
                <div className="ph"><Image src={s.img} alt={`SDG ${g.n} story at SRIHER: ${s.tag}`} fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
                <div className="tx">
                  <span className="tag"><Image src={g.icon} alt={`SDG ${g.n} icon`} width={22} height={22} /> SDG {g.n} · {s.tag}</span>
                  <h3>{s.title}</h3>
                  <span className="more">Read story ↗</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
