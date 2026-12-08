import raw from "./content.json";
import dims from "./dims.json";

export type Photo = { src: string; label: string; alt?: string };
export type Evidence = { code: string; title: string; url: string };
export type Section = { title: string; brief: string; photos: Photo[]; evidence: Evidence[]; orig_title?: string; orig_brief?: string };
export type Goal = {
  n: number;
  name: string;
  color: string;
  icon: string;
  intro: string;
  sections: Section[];
  reports: Evidence[];
  progressReport?: Evidence | null;
};

export const site = raw as unknown as {
  university: string;
  short: string;
  period: string;
  stats: { value: number; suffix: string; label: string }[];
  about: string[];
  goals: Goal[];
};

/** Only these seven goals are part of this site. */
export const GOAL_NUMBERS = [3, 4, 5, 6, 9, 13, 17] as const;

export const goals: Goal[] = GOAL_NUMBERS.map((n) => {
  const g = site.goals.find((x) => x.n === n);
  if (!g) throw new Error(`Missing SDG ${n} in content.json`);
  return g;
});

export const getGoal = (n: number) => goals.find((g) => g.n === n);

/** Alt text for every goal photo. A caption shared by several photos (e.g. "Water Policy, SRIHER, 2025–26") gets the
 *  highlight it belongs to and its place in the set, so no two photos carry the same description. */
const altBySrc = new Map<string, string>();
{
  const all = goals.flatMap((g) => g.sections.flatMap((s) => s.photos.map((p, i) => ({ g, s, p, i }))));
  const uses = new Map<string, number>();
  for (const { p } of all) uses.set(p.label, (uses.get(p.label) ?? 0) + 1);
  for (const { g, s, p, i } of all) {
    if (altBySrc.has(p.src)) continue;
    const plain = p.label.replace(/, SRIHER, 20\d\d–\d\d$/, "");
    altBySrc.set(p.src, (uses.get(p.label) ?? 0) > 1
      ? `${s.title} at SRIHER, Chennai (SDG ${g.n}${plain !== s.title ? `, ${plain}` : ""}), photo ${i + 1} of ${s.photos.length}`
      : p.label);
  }
}
export const photoAlt = (src: string, fallback = "SDG activity at SRIHER, Chennai") => altBySrc.get(src) ?? fallback;

/** Distinct evidence documents across all goals (a document shared by two goals counts once). One number used everywhere. */
export const evidenceTotal = new Set(goals.flatMap((g) => g.reports.map((r) => r.url))).size;
/** Number of goals reported, as a word for headings. */
export const goalCountWord = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][goals.length] ?? String(goals.length);
// keep the published stat in step with the evidence list
for (const st of site.stats) if (/evidence/i.test(st.label)) st.value = evidenceTotal;

export const slugOf = (n: number) => `sdg-${n}`;

export function size(src: string): [number, number] {
  const key = src.split("/").pop() ?? "";
  const d = (dims as Record<string, number[]>)[key];
  return d ? [d[0], d[1]] : [1600, 1067];
}

/** UN wording of each goal. */
export const tagline: Record<number, string> = {
  3: "Ensure healthy lives and promote well-being for all at all ages.",
  4: "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.",
  5: "Achieve gender equality and empower all women and girls.",
  6: "Ensure availability and sustainable management of water and sanitation for all.",
  9: "Build resilient infrastructure, promote inclusive and sustainable industrialisation and foster innovation.",
  13: "Take urgent action to combat climate change and its impacts.",
  17: "Strengthen the means of implementation and revitalise the global partnership for sustainable development.",
};

/** Short hero line per goal (our own words). */
export const shortName: Record<number, string> = {
  3: "Good Health",
  4: "Quality Education",
  5: "Gender Equality",
  6: "Clean Water",
  9: "Industry & Innovation",
  13: "Climate Action",
  17: "Partnerships",
};

/** Hero photo per goal. */
export const goalHero: Record<number, string> = {
  3: "/img/photos/w-133.webp",
  4: "/img/photos/w-32.webp",
  5: "/img/photos/w-123.webp",
  6: "/img/photos/w-20.webp",
  9: "/img/photos/9-meduora-launch.webp",
  13: "/img/photos/w-0.webp",
  17: "/img/photos/w-62.webp",
};

/**
 * SDG keywords per goal. Compiled from the SDG keyword vocabularies that
 * universities use to map research and activity to the goals (the Elsevier /
 * Auckland SDG queries, the SDSN compiled keyword list) and the themes the
 * University of Manchester, Griffith University and University of Michigan
 * group their SDG pages under. Used for chips, page metadata and search.
 */
export const keywords: Record<number, string[]> = {
  3: [
    "universal health coverage", "community health", "maternal health", "child health",
    "non-communicable diseases", "mental health", "well-being", "communicable diseases",
    "tuberculosis", "vaccination", "health screening", "sexual and reproductive health",
    "tobacco control", "health workforce", "primary health care", "public health",
    "health education", "physical activity", "nutrition", "health equity",
  ],
  4: [
    "quality education", "lifelong learning", "inclusive education", "open educational resources",
    "free access", "skill development", "vocational training", "TVET", "scholarships",
    "teacher training", "digital literacy", "first-generation learners", "outreach education",
    "public lectures", "continuing education", "education for sustainable development",
    "equitable access", "community training",
  ],
  5: [
    "gender equality", "women's empowerment", "women in STEM", "women in leadership",
    "gender pay gap", "maternity policy", "paternity policy", "childcare", "anti-discrimination",
    "transgender inclusion", "mentoring", "women's access schemes", "gender-based violence",
    "sexual harassment prevention", "women's health", "equal opportunity", "inclusion",
  ],
  6: [
    "clean water", "sanitation", "wastewater treatment", "water reuse", "water recycling",
    "rainwater harvesting", "groundwater recharge", "water quality", "drinking water",
    "water conservation", "water efficiency", "water security", "lake restoration",
    "sewage treatment plant", "water-conscious planting", "hygiene", "WASH",
    "integrated water resources management",
  ],
  9: [
    "industry, innovation and infrastructure", "innovation ecosystem", "university–industry collaboration",
    "industry partnerships", "technology transfer", "knowledge exchange", "research commercialisation",
    "translational research", "patents", "intellectual property", "faculty-led start-ups", "start-up incubation",
    "entrepreneurship", "research infrastructure", "sponsored research laboratories", "MedTech innovation",
    "digital health", "AI in healthcare", "robotic-assisted surgery", "simulation-based training",
    "GLP pre-clinical research", "resilient infrastructure",
  ],
  13: [
    "climate action", "climate change", "climate adaptation", "climate mitigation",
    "carbon neutral", "net zero", "greenhouse gas emissions", "low-carbon energy",
    "renewable energy", "solar power", "climate resilience", "disaster risk reduction",
    "climate education", "tree plantation", "carbon footprint", "heatwave preparedness",
    "climate action plan", "environmental awareness",
  ],
  17: [
    "global partnerships", "MoUs", "international collaboration", "policy engagement",
    "government collaboration", "NGO partnerships", "cross-sector dialogue",
    "SDG reporting", "data sharing", "capacity building", "knowledge transfer",
    "education for the SDGs", "North–South collaboration", "best practice",
    "multi-stakeholder", "research collaboration", "community partnerships",
  ],
};

/** Four ways a university works on the SDGs (Manchester's model). */
export const pillars = [
  { title: "Research", body: "Health, water and climate research carried from the lab into hospital wards and villages.", icon: "flask" },
  { title: "Learning & students", body: "Open courses, skill training and student volunteers who take the goals into the community.", icon: "cap" },
  { title: "Public engagement", body: "Camps, campaigns and partnerships with government, NGOs and schools.", icon: "people" },
  { title: "Campus operations", body: "A 149 acre campus that recycles more than half its water and tracks its energy use.", icon: "leaf" },
] as const;

export const heroSlides = [
  { src: "/img/photos/6-5-web0.webp", caption: "NSS volunteers after a lake clean-up drive" },
  { src: "/img/photos/13-1-web0.webp", caption: "Environment Day rally at SRIHER" },
  { src: "/img/photos/hero-lake-rowing.webp", caption: "Students rowing at the water sports centre on the SRIHER campus lake" },
  { src: "/img/photos/w-108.webp", caption: "Project VOICES: English training for school students" },
];
