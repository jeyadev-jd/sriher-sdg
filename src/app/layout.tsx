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
    default: "SRIHER SDG Impact Report 2025–26 | Sustainable Development Goals",
    template: "%s | SRIHER SDG",
  },
  description:
    "How Sri Ramachandra Institute of Higher Education and Research (SRIHER), Chennai, works on SDG 3, 4, 5, 6, 9, 13 and 17: verified activity, photographs and evidence for July 2025 – June 2026.",
  applicationName: "SRIHER SDG Impact",
  keywords: coreKeywords,
  authors: [{ name: "Sri Ramachandra Institute of Higher Education and Research", url: "https://sriramachandra.edu" }],
  publisher: "Sri Ramachandra Institute of Higher Education and Research",
  category: "education",
  alternates: { canonical: BASE, types: { "text/plain": `${BASE}/llms.txt` } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website", siteName: "SRIHER SDG Impact", locale: "en_IN", url: BASE,
    title: "SRIHER SDG Impact Report 2025–26",
    description: "Verified SDG 3, 4, 5, 6, 9, 13 and 17 activity at Sri Ramachandra, Chennai.",
    images: [{ url: "/img/photos/campus-aerial.webp", width: 1024, height: 576, alt: "SRIHER campus, Porur, Chennai" }],
  },
  twitter: { card: "summary_large_image", title: "SRIHER SDG Impact Report 2025–26", images: ["/img/photos/campus-aerial.webp"] },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/sdg-wheel.png` },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#105c8e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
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
