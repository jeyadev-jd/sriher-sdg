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
      trailingSlash: true,
      compress: true,
      poweredByHeader: false,
      images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 31536000,
        remotePatterns: [],
      },
      async headers() {
        // browser security headers for every page (GitHub Pages cannot send headers; this applies when served by Next)
        const csp = [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob:",
          "font-src 'self' data:",
          "connect-src 'self'",
          "frame-src 'self' https://www.google.com",
          "frame-ancestors 'self'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          "upgrade-insecure-requests",
        ].join("; ");
        return [
          {
            source: "/:path*",
            headers: [
              { key: "Content-Security-Policy", value: csp },
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "X-Frame-Options", value: "SAMEORIGIN" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
              { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
              { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
              { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
            ],
          },
          {
            source: "/img/:path*",
            headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
          },
        ];
      },
      turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
    };

export default nextConfig;
