import Splash from "@/components/Splash";
import Tips from "@/components/Tips";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import BookLauncher from "@/components/BookLauncher";
import JsonLd from "@/components/JsonLd";
import { BASE, coreKeywords, websiteLd } from "@/lib/seo";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "SRIHER SDG",
    template: "%s | SRIHER SDG",
  },
  description:
    "How Sri Ramachandra Institute of Higher Education and Research (SRIHER), Chennai, works on SDG 3, 4, 5, 6, 9, 13 and 17: verified activity, photographs and evidence for July 2025 – June 2026.",
  applicationName: "SRIHER SDG Impact",
  keywords: coreKeywords,
  authors: [{ name: "Sri Ramachandra Institute of Higher Education and Research", url: "https://sriramachandra.edu" }],
  publisher: "Sri Ramachandra Institute of Higher Education and Research",
  category: "education",
  // site ownership tags for Google Search Console and Bing Webmaster Tools (set at build time once the codes are issued)
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
  referrer: "strict-origin-when-cross-origin",
  alternates: { canonical: BASE, types: { "text/plain": `${BASE}/llms.txt` } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website", siteName: "SRIHER SDG Impact", locale: "en_IN", url: BASE,
    title: "SRIHER SDG Impact Report 2025–26",
    description: "Verified SDG 3, 4, 5, 6, 9, 13 and 17 activity at Sri Ramachandra, Chennai.",
    images: [{ url: "/img/og/img-photos-campus-aerial.jpg", width: 1200, height: 630, alt: "SRIHER campus, Porur, Chennai", type: "image/jpeg" }],
  },
  twitter: { card: "summary_large_image", title: "SRIHER SDG Impact Report 2025–26", images: ["/img/og/img-photos-campus-aerial.jpg"] },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/favicon-sriher.png`, apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/apple-icon-sriher.png` },
  formatDetection: { telephone: false },
  // location of the campus, for local search
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Porur, Chennai",
    "geo.position": "13.0358;80.1428",
    ICBM: "13.0358, 80.1428",
    // classic descriptive tags, as on the main SRIHER and partner sites
    abstract: "SRIHER SDG Impact Report 2025–26: how Sri Ramachandra Institute of Higher Education and Research, Chennai, advances UN Sustainable Development Goals 3, 4, 5, 6, 9, 13 and 17, with verified evidence for THE Impact Rankings.",
    "page-topic": "Sustainable Development Goals, SDG Impact Report, THE Impact Rankings, Sri Ramachandra Institute of Higher Education and Research, Chennai, Tamil Nadu, India",
    "page-type": "SDG Impact Report",
    site: "SRIHER SDG",
    copyright: `Copyright © ${new Date().getFullYear()}, Sri Ramachandra Institute of Higher Education and Research`,
    distribution: "Global",
    "revisit-after": "7 days",
    rating: "General",
    audience: "All",
  },
};

export const viewport: Viewport = {
  themeColor: "#105c8e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* no JavaScript (some crawlers, link previews, strict browsers): show every section and skip the splash */}
        <noscript><style>{".rv,.rv-l,.rv-s,.rv-x,.rv-x li{opacity:1!important;transform:none!important;animation:none!important}.splash{display:none!important}"}</style></noscript>
      </head>
      <body>
        {/* later pages of the same visit skip the splash (runs before it is painted) */}
        <script dangerouslySetInnerHTML={{ __html: 'try{if(sessionStorage.getItem("sdg-splash"))document.documentElement.classList.add("no-splash")}catch(e){}' }} />
        <Splash />
        <Tips />
        <JsonLd data={websiteLd()} />
        <Header />
        <BookLauncher />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
