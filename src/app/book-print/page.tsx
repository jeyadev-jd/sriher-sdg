import type { Metadata } from "next";
import PrintBook from "./PrintBook";

export const metadata: Metadata = { title: "Report book (print)", robots: { index: false, follow: false } };

export default function Page() {
  return <PrintBook />;
}
