import books from "@/data/pdfbooks.json";

/** The three yearly impact reports, newest first: small enough for client components (header). */
const B = books as Record<string, { label: string; pdf: string }>;
const CURRENT = Math.max(...Object.keys(B).map(Number));
const periodOf = (label: string) => {
  const [a, b] = label.split("-");
  return `July ${a} – June 20${b}`;
};

export const yearReports = Object.entries(B)
  .map(([y, b]) => ({ year: Number(y), label: b.label.replace("-", "–"), period: periodOf(b.label), pdf: b.pdf, href: `/reports/sdg-impact-report-${b.label}`, current: Number(y) === CURRENT }))
  .sort((a, b) => b.year - a.year);
