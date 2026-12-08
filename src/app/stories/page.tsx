import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta, storiesLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import type { CSSProperties } from "react";
import PageHero from "@/components/PageHero";
import stories from "@/data/stories.json";
import Link from "next/link";
import { getGoal, goals, slugOf } from "@/data/site";

export const metadata: Metadata = pageMeta({
  path: "/stories",
  title: "SDG Stories & News from SRIHER, Chennai",
  description: "News and stories of SDG action at SRIHER: lake clean-ups, health camps, Women's Day, Environment Day, international partnerships and more.",
  image: "/img/photos/13-1-web0.webp",
  keywords: ["SDG news","university sustainability stories","NSS lake clean-up"],
});

export default function Stories() {
  return (
    <>
      <JsonLd data={storiesLd()} />
      <PageHero eyebrow="Stories" h1="SDG stories and news from SRIHER" title={<>Stories of <span style={{ color: "var(--sun)" }}>change.</span></>} lead="SDG action at SRIHER: health camps, lake clean-ups, climate awareness, women's empowerment and global partnerships. Each story opens on sriramachandra.edu." img="/img/photos/13-1-web0.webp" />
      <section className="section tight">
        <div className="wrap st-intro rv">
          <h2 className="h-md">SDG news from Sri Ramachandra, Chennai</h2>
          <p>
            These stories show the Sustainable Development Goals at work across SRIHER&apos;s hospital, classrooms, villages and green campus in Porur:
            NSS lake clean-ups and tree plantation drives, free health camps, women&apos;s health and gender equality events, start-ups and patents, and
            partnerships with universities abroad. Each story links to the full article on sriramachandra.edu, and each goal links to its verified evidence.
          </p>
          <nav className="st-goals" aria-label="Stories by goal">
            {goals.filter((g) => stories.some((x) => x.goal === g.n)).map((g) => (
              <Link key={g.n} href={`/${slugOf(g.n)}`} style={{ "--g": g.color } as CSSProperties}>
                <Image src={g.icon} alt="" width={24} height={24} /> SDG {g.n} · {stories.filter((x) => x.goal === g.n).length} {stories.filter((x) => x.goal === g.n).length === 1 ? "story" : "stories"}
              </Link>
            ))}
          </nav>
        </div>
        <div className="wrap story-grid">
          {stories.map((s, i) => {
            const g = getGoal(s.goal)!;
            return (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={`stc rv ${i === 0 ? "big" : ""}`} style={{ "--g": g.color, "--d": `${(i % 3) * 0.07}s` } as CSSProperties}>
                <div className="ph"><Image src={s.img} alt={`${s.title} (SDG ${g.n}, SRIHER)`} fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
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
