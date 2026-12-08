import type { Metadata } from "next";
import { goals, keywords, site, slugOf, tagline, type Goal } from "@/data/site";
import { extraKeywords, targets } from "@/data/targets";
import stories from "@/data/stories.json";

// the address the site is served from: set SITE_URL at build time (the GitHub Pages workflow fills it in from the Pages settings)
export const BASE = (process.env.SITE_URL || "https://sdg.sriramachandra.edu.in").replace(/\/+$/, "");
/** Full address of a page, always with the trailing slash the site serves (sitemap, canonical, schema and llms.txt all agree). */
export const pageUrl = (path = "/") => `${BASE}${path === "/" || path === "" ? "/" : path.replace(/\/?$/, "/")}`;
export const ORG = "Sri Ramachandra Institute of Higher Education and Research";
export const MAIN = "https://sriramachandra.edu";

/** Search terms people use for university SDG work, in addition to per-goal vocabularies. */
export const coreKeywords = [
  "SRIHER SDG", "SRIHER sustainability", "Sri Ramachandra SDG", "Sri Ramachandra sustainability report",
  "Sustainable Development Goals university India", "SDG university Chennai", "THE Impact Rankings SRIHER",
  "Times Higher Education (THE) Sustainability Impact Ratings (formerly Impact Rankings)", "UN SDGs higher education", "university sustainability report 2025-26",
  "SDG 3 good health", "SDG 4 quality education", "SDG 5 gender equality", "SDG 6 clean water and sanitation",
  "SDG 9 industry innovation and infrastructure", "SDG 13 climate action", "SDG 17 partnerships for the goals", "green campus Chennai", "UI GreenMetric",
  "deemed university Porur", "NAAC A++ university Chennai",
  "Sustainable Development Goals", "SDGs", "UN SDG", "2030 Agenda", "SDG report", "SDG impact report",
  "sustainability in higher education", "university social responsibility", "ESG university", "SDG mapping",
  "SDG keywords", "THE Impact Rankings India", "QS sustainability ranking", "green university India",
  "best university for sustainability Chennai", "Tamil Nadu university SDG", "medical university sustainability",
];

/** Every search term for a goal: core vocabulary, THE metric names, long-tail terms and UN target names. */
export const goalKeywords = (n: number) => [
  `SDG ${n}`, `SDG${n}`, `Goal ${n}`, `Sustainable Development Goal ${n}`, `SRIHER SDG ${n}`,
  ...keywords[n], ...extraKeywords[n], ...targets[n].map(([t, l]) => `SDG target ${t} ${l.toLowerCase()}`),
];

type PageSeo = { path: string; title: string; description: string; image?: string; keywords?: string[] };

/** Share-preview file (1200x630 JPG) made from a page image by scripts/og-images.py. */
export const ogImage = (src: string) => `/img/og/${src.toLowerCase().replace(/\.[a-z]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}.jpg`;

/** One place that builds canonical, Open Graph, Twitter and keyword metadata for a page.
 *  A title that already names SRIHER is used as the full title; others get " | SRIHER SDG". */
export function pageMeta({ path, title, description, image = "/img/photos/campus-aerial.webp", keywords: kw = [] }: PageSeo): Metadata {
  const url = pageUrl(path);
  const full = /SRIHER/.test(title) ? title : `${title} | SRIHER SDG`;
  const og = ogImage(image);
  return {
    title: { absolute: full },
    description,
    keywords: [...kw, ...coreKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: "website", url, siteName: "SRIHER SDG Impact", locale: "en_IN",
      title: full, description,
      images: [{ url: og, width: 1200, height: 630, alt: title, type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [og] },
  };
}

export const orgLd = {
  "@type": "CollegeOrUniversity",
  "@id": `${MAIN}/#org`,
  name: ORG,
  alternateName: ["SRIHER", "Sri Ramachandra University", "Sri Ramachandra"],
  url: MAIN,
  logo: `${BASE}/img/sriher-logo-hd.png`,
  address: { "@type": "PostalAddress", streetAddress: "No.1, Ramachandra Nagar", addressLocality: "Porur, Chennai", addressRegion: "Tamil Nadu", postalCode: "600116", addressCountry: "IN" },
  telephone: "+91-44-24768027",
  email: "registrar@sriramachandra.edu.in",
  geo: { "@type": "GeoCoordinates", latitude: 13.0383, longitude: 80.1398 },
  sameAs: [
    MAIN,
    "https://en.wikipedia.org/wiki/Sri_Ramachandra_Institute_of_Higher_Education_and_Research",
    "https://www.instagram.com/sriher.official/",
    "https://www.facebook.com/SRIHER.Official/",
    "https://www.youtube.com/channel/UC3c7OTHOy2wT3grS0aVtl6Q",
    "https://in.linkedin.com/school/sriher-official/",
  ],
  // what the site is about, as entities search engines and AI tools link to
  knowsAbout: ["Sustainable Development Goals", "THE Impact Rankings", "Good Health and Well-being", "Quality Education", "Gender Equality", "Clean Water and Sanitation", "Industry, Innovation and Infrastructure", "Climate Action", "Partnerships for the Goals"],
};

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      orgLd,
      {
        "@type": "WebSite", "@id": `${BASE}/#site`, url: pageUrl("/"), name: "SRIHER SDG Impact",
        description: `How ${ORG} works on SDG 3, 4, 5, 6, 9, 13 and 17, verified activity and evidence for ${site.period}.`,
        publisher: { "@id": `${MAIN}/#org` }, inLanguage: "en-IN",
        // site search box in Google results: the evidence page filters by query
        potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${BASE}/evidence/?q={search_term_string}` }, "query-input": "required name=search_term_string" },
        about: goals.map((g) => ({ "@type": "Thing", name: `SDG ${g.n}: ${g.name}` })),
      },
    ],
  };
}

export function crumbs(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: pageUrl(path) })),
  };
}

/** Question-and-answer pairs built from verified highlights: good for rich results and for AI answer engines. */
export function goalFaq(g: Goal) {
  const qa: [string, string][] = [
    [`What is SRIHER doing for SDG ${g.n} (${g.name})?`, g.intro],
    ...g.sections.map((s) => [`${s.title}: what has SRIHER done?`, s.brief] as [string, string]),
    [`Where is the evidence for SRIHER's SDG ${g.n} work?`, `${g.reports.length} evidence documents for SDG ${g.n} are listed at ${pageUrl(`/${slugOf(g.n)}`)}, covering ${site.period}.`],
  ];
  return { "@type": "FAQPage", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}

export function goalLd(g: Goal) {
  const url = pageUrl(`/${slugOf(g.n)}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url, url, name: `SDG ${g.n}: ${g.name} at SRIHER`,
        description: g.intro, inLanguage: "en-IN", isPartOf: { "@id": `${BASE}/#site` },
        about: { "@type": "Thing", name: `Sustainable Development Goal ${g.n}: ${g.name}`, description: tagline[g.n] },
        keywords: goalKeywords(g.n).join(", "), temporalCoverage: "2025-07/2026-06",
        publisher: { "@id": `${MAIN}/#org` },
        mentions: targets[g.n].map(([t, l]) => ({ "@type": "Thing", name: `SDG target ${t}: ${l}` })),
        hasPart: g.sections.map((s, i) => ({ "@type": "CreativeWork", name: s.title, abstract: s.brief, url: `${url}#h-${i}`, citation: s.evidence.map((e) => e.url) })),
      },
      crumbs([["Home", "/"], [`SDG ${g.n}`, `/${slugOf(g.n)}`]]),
      goalFaq(g),
    ],
  };
}


/** Generic page graph: WebPage + breadcrumb, optionally with an ItemList of highlights. */
export function pageLd(o: { path: string; name: string; description: string; type?: string; items?: { name: string; description?: string; url?: string; image?: string }[] }) {
  const url = pageUrl(o.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": o.type ?? "WebPage", "@id": url, url, name: o.name, description: o.description, inLanguage: "en-IN",
        isPartOf: { "@id": `${BASE}/#site` }, publisher: { "@id": `${MAIN}/#org` }, temporalCoverage: "2025-07/2026-06",
        about: goals.map((g) => ({ "@type": "Thing", name: `SDG ${g.n}: ${g.name}` })),
        ...(o.items ? { mainEntity: { "@type": "ItemList", numberOfItems: o.items.length, itemListElement: o.items.map((it, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", ...it, ...(it.image ? { image: `${BASE}${it.image}` } : {}) } })) } } : {}),
      },
      crumbs([["Home", "/"], [o.name, o.path]]),
    ],
  };
}

export function storiesLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": pageUrl("/stories"), url: pageUrl("/stories"), name: "SDG stories & news from SRIHER", isPartOf: { "@id": `${BASE}/#site` },
        mainEntity: {
          "@type": "ItemList",
          // plain links to the stories on sriramachandra.edu (no publish dates on hand, so not NewsArticle)
          numberOfItems: stories.length,
          itemListElement: stories.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: s.url, image: `${BASE}${s.img}` })),
        },
      },
      crumbs([["Home", "/"], ["Stories", "/stories"]]),
    ],
  };
}

export function evidenceLd() {
  const docs = goals.flatMap((g) => g.reports.map((r) => ({ g: g.n, ...r })));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset", "@id": pageUrl("/evidence"), url: pageUrl("/evidence"),
        name: `SRIHER SDG evidence documents, ${site.period}`,
        description: `${docs.length} evidence documents for SDG 3, 4, 5, 6, 9, 13 and 17, as submitted to the Times Higher Education (THE) Sustainability Impact Ratings (formerly Impact Rankings).`,
        creator: { "@id": `${MAIN}/#org` }, temporalCoverage: "2025-07/2026-06", isAccessibleForFree: true,
        keywords: ["SDG evidence", "THE Impact Rankings", ...goals.map((g) => `SDG ${g.n}`)],
        distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${BASE}/sdg-data.json` }],
        hasPart: docs.map((d) => ({ "@type": "DigitalDocument", name: `SDG ${d.g} · ${d.code} ${d.title}`, url: d.url, encodingFormat: "application/pdf" })),
      },
      crumbs([["Home", "/"], ["Evidence", "/evidence"]]),
    ],
  };
}
