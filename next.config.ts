import type { NextConfig } from "next";

// GITHUB_PAGES=1 builds a fully static site (./out) for GitHub Pages.
const pages = process.env.GITHUB_PAGES === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = pages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      poweredByHeader: false,
      images: { loader: "custom", loaderFile: "./src/lib/img-loader.ts" },
      turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
    }
  : {
      compress: true,
      poweredByHeader: false,
      images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 31536000,
        remotePatterns: [],
      },
      async headers() {
        return [
          {
            source: "/img/:path*",
            headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
          },
        ];
      },
      turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
    };

export default nextConfig;
