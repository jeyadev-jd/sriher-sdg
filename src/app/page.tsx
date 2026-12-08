import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Counter from "@/components/Counter";
import GoalCarousel from "@/components/GoalCarousel";
import HeroSlides from "@/components/HeroSlides";
import Icon from "@/components/Icon";
import KeywordTabs from "@/components/KeywordTabs";
import { evidenceTotal, photoAlt, goals, heroSlides, keywords, pillars, shortName, site, slugOf, goalHero } from "@/data/site";

export const metadata: Metadata = {
  ...pageMeta({ path: "/", title: "SRIHER SDG Impact Report 2025–26", description: `How Sri Ramachandra (SRIHER), Chennai acts on seven UN SDGs: 801 health outreach activities, 53.4% of water recycled and ${evidenceTotal} evidence documents.` }),
  title: { absolute: "SRIHER SDG Impact Report 2025–26 | Sri Ramachandra Chennai" },
};

export default function Home() {
  const stories = [
    { g: 3, s: 1 },
    { g: 4, s: 3 },
    { g: 5, s: 2 },
    { g: 6, s: 0 },
    { g: 9, s: 0 },
    { g: 13, s: 0 },
    { g: 17, s: 1 },
  ]
    .map(({ g, s }) => ({ goal: goals.find((x) => x.n === g)!, sec: goals.find((x) => x.n === g)!.sections[s] }))
    .filter((x) => x.sec);

  return (
    <>
      <section className="hero">
        <HeroSlides slides={heroSlides} />
        <div className="wrap">
          <div className="content enter">
            <h1 className="eyebrow light">SRIHER SDG Impact Report 2025–26</h1>
            <p className="h-xl" role="doc-subtitle">
              Health for all.<br />
              <span style={{ color: "var(--sun)" }}>Action</span> for the planet.
            </p>
            <p>
              How Sri Ramachandra turns seven UN Sustainable Development Goals: <strong>SDG 3, 4, 5, 6, 9, 13 and 17</strong>, into everyday work:
              in its hospital, its classrooms, its villages and its 149 acre green campus.
            </p>
            <div className="ctas">
              <a href="#goals" className="btn btn-red">Explore the goals <span className="arrow">→</span></a>
              <a href="#about" className="btn btn-ghost">About SRIHER</a>
            </div>
            <div className="chips" aria-label="Goals">
              {goals.map((g) => (
                <Link key={g.n} href={`/${slugOf(g.n)}`} aria-label={`SDG ${g.n}: ${g.name}`}>
                  <Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} width={48} height={48} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap">
          <div className="band rv-s">
            {site.stats.map((s) => (
              <div className="stat" key={s.label}>
                <Counter value={s.value} suffix={s.suffix} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about" style={{ background: "linear-gradient(180deg,#fff, var(--cream))" }}>
        <div className="wrap dims">
          <div className="mosaic rv-s">
            {["/img/photos/w-33.webp", "/img/photos/w-133.webp", "/img/photos/w-1.webp", "/img/photos/w-53.webp"].map((src, i) => (
              <div className="m" key={src}>
                <Image src={src} alt={photoAlt(src, ["NSS volunteers at an SRIHER community drive", "SRIHER students and staff at an SDG event", "SRIHER outreach team with the community", "SRIHER students at a campus sustainability activity"][i])} fill sizes="(max-width: 860px) 45vw, 22vw" style={{ transitionDelay: `${i * 60}ms` }} />
              </div>
            ))}
          </div>
          <div>
            <span className="eyebrow rv">Our approach</span>
            <h2 className="h-lg rv" style={{ marginTop: "1rem", "--d": ".05s" } as CSSProperties}>
              One university.<br /><span className="accent-navy">Four ways to act on the SDGs.</span>
            </h2>
            <p className="lead rv" style={{ marginTop: "1rem", "--d": ".1s" } as CSSProperties}>{site.about[0]}</p>
            <div className="pillars">
              {pillars.map((p, i) => (
                <div className="pillar rv" key={p.title} style={{ "--d": `${0.1 + i * 0.07}s` } as CSSProperties}>
                  <span className="ic"><Icon name={p.icon} /></span>
                  <div><h3>{p.title}</h3><p>{p.body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="goals">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv">Our seven goals</span>
            <h2 className="h-lg rv">Seven Sustainable Development Goals. <span className="accent">One shared commitment.</span></h2>
            <div className="squiggle rv" />
            <p className="lead rv">Verified SDG work from {site.period} on good health, quality education, gender equality, clean water, industry and innovation, climate action and partnerships, with photographs and the evidence submitted to THE Sustainability Impact Ratings (formerly Impact Rankings).</p>
          </div>
          <GoalCarousel items={goals.map((g) => ({ n: g.n, name: g.name, short: shortName[g.n], icon: g.icon, color: g.color }))} label="SRIHER's seven Sustainable Development Goals">
            {goals.map((g) => (
              <Link key={g.n} href={`/${slugOf(g.n)}`} className="gcard" style={{ "--g": g.color } as CSSProperties}>
                <div className="ph">
                  <Image src={goalHero[g.n]} alt={`SDG ${g.n} ${g.name} activity at SRIHER`} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />
                  <span className="num">{String(g.n).padStart(2, "0")}</span>
                  <span className="icon"><Image src={g.icon} alt={`SDG ${g.n}: ${g.name}`} fill sizes="58px" /></span>
                </div>
                <div className="body">
                  <h3>{g.name}</h3>
                  <p>{g.intro}</p>
                  <span className="more">{g.sections.length} highlights · {g.reports.length} evidence files <i>→</i></span>
                </div>
                <div className="bar" />
              </Link>
            ))}
          </GoalCarousel>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv">Impact in action</span>
            <h2 className="h-lg rv">From SDG targets <span className="accent">to ground-level change.</span></h2>
          </div>
          {stories.map(({ goal, sec }, i) => (
            <article key={goal.n} className={`story ${i % 2 ? "flip" : ""}`} style={{ "--g": goal.color } as CSSProperties}>
              <div className="story-media rv-s">
                <Image src={sec.photos[0]?.src ?? goalHero[goal.n]} alt={sec.photos[0] ? photoAlt(sec.photos[0].src, sec.photos[0].label) : `${sec.title} at SRIHER`} fill sizes="(max-width: 860px) 100vw, 55vw" />
                <span className="tag"><i />SDG {goal.n} · {shortName[goal.n]}</span>
              </div>
              <div className="rv">
                <span className="eyebrow">{goal.name}</span>
                <h3 className="h-md">{sec.title}</h3>
                <p>{lead(sec.brief)}</p>
                <Link href={`/${slugOf(goal.n)}`} className="btn btn-navy" style={{ marginTop: "1.4rem", background: goal.color }}>
                  More on SDG {goal.n} <span className="arrow">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section kw-sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv">SDG keywords</span>
            <h2 className="h-lg rv">SDG keywords <span className="accent-navy">for each goal.</span></h2>
            <p className="lead rv">SDG keywords used by leading universities to map their research, teaching and campus operations to the UN Sustainable Development Goals, and how SRIHER&apos;s activity lines up with them.</p>
          </div>
          <div className="rv">
            <KeywordTabs groups={goals.map((g) => ({ n: g.n, color: g.color, short: shortName[g.n], icon: g.icon, words: keywords[g.n] }))} />
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="about-card rv-s">
            <div className="media">
              <Image src="/img/photos/6-lake-2.webp" alt="SRIHER campus lake" fill sizes="(max-width: 860px) 100vw, 40vw" />
            </div>
            <div className="txt">
              <span className="quote"><b>“</b>Healthy people on a healthy planet</span>
              <h2 className="h-md">About {site.short}: a university for sustainable development</h2>
              {site.about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Home-page teaser: whole sentences up to about 360 characters. */
function lead(text: string): string {
  if (text.length <= 380) return text;
  const parts = text.split(/(?<=[.!?])\s+(?=[A-Z])/);
  let out = "";
  for (const p of parts) {
    if (out && (out + " " + p).length > 360) break;
    out = out ? `${out} ${p}` : p;
  }
  return out;
}
