import type { NextConfig } from "next";
import { execSync } from "child_process";

const getCommitHash = (dir: string | null = null) => {
  try {
    const command = dir ? `git -C ${dir} rev-parse --short HEAD` : "git rev-parse --short HEAD";
    return execSync(command).toString().trim();
  } catch {
    return "unknown";
  }
};

const frontendCommitHash = getCommitHash();
const contentCommitHash = getCommitHash("content");

const HTML_CACHE = "public, max-age=0, s-maxage=31536000, stale-while-revalidate=604800";
const ASSET_CACHE = "public, max-age=604800, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  env: {
    NEXT_PUBLIC_COMMIT_HASH: frontendCommitHash,
    NEXT_PUBLIC_CONTENT_COMMIT_HASH: contentCommitHash,
    NEXT_PUBLIC_NAVBAR_TITLE: "0xfzz | Faiz Nurdiana",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/projects/git-based-portofolio-system",
        destination: "/projects/git-based-portfolio-system",
        statusCode: 301,
      },
      {
        source:
          "/blog/first-blog-content-upcoming-fun-projects-and-little-bit-introduction",
        destination: "/blog/introduction-and-upcoming-projects",
        statusCode: 301,
      },
      {
        source: "/site.webmanifest",
        destination: "/manifest.webmanifest",
        statusCode: 301,
      },
      {
        source: "/feed.xml",
        destination: "/rss.xml",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/favicon.ico",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/favicon-:size(\\d+x\\d+).png",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/android-chrome-:size(\\d+x\\d+).png",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/manifest.webmanifest",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/llms.txt",
        headers: [{ key: "Cache-Control", value: ASSET_CACHE }],
      },
      {
        source: "/rss.xml",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/blog/:slug*",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/projects/:slug*",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/experiences",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/contact",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/components",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: HTML_CACHE }],
      },
    ];
  },
};

export default nextConfig;
