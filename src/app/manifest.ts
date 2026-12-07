export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SRIHER SDG Impact", short_name: "SRIHER SDG",
    description: "Sri Ramachandra's work on SDG 3, 4, 5, 6, 9, 13 and 17, with evidence.",
    start_url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`, display: "standalone", background_color: "#ffffff", theme_color: "#105c8e",
    icons: [{ src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/sdg-wheel.webp`, sizes: "any", type: "image/png" }],
  };
}
