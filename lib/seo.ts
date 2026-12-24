import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";
import type { SiteConfig } from "@/lib/types";

export const DEFAULT_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export interface BuildMetadataOptions {
  /** Page title. Goes through the root title.template unless absoluteTitle is set. */
  title?: string;
  /** Ignore the root title template (used by the homepage). */
  absoluteTitle?: boolean;
  description: string;
  /** Route path such as "/blog/my-post" — used for canonical and og:url. */
  path: string;
  type?: "website" | "article" | "profile";
  /** Explicit image override. Defaults to the generated /opengraph-image route. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** ISO-8601 timestamp for article OpenGraph metadata. */
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noIndex?: boolean;
  follow?: boolean;
}

export function createMetadata(
  siteConfig: SiteConfig,
  opts: BuildMetadataOptions
): Metadata {
  const personName = siteConfig.metadata.name;
  const siteName = siteConfig.metadata.title;
  const rawTitle = opts.title ?? siteName;
  const fullTitle = opts.absoluteTitle
    ? rawTitle
    : `${rawTitle} | ${personName}`;
  const path = opts.path.startsWith("/") ? opts.path : `/${opts.path}`;

  const image = opts.image
    ? {
        url: opts.image,
        alt: opts.imageAlt ?? fullTitle,
        ...(opts.imageWidth ? { width: opts.imageWidth } : {}),
        ...(opts.imageHeight ? { height: opts.imageHeight } : {}),
      }
    : {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: opts.imageAlt ?? fullTitle,
      };

  const commonOpenGraph = {
    title: fullTitle,
    description: opts.description,
    url: path,
    siteName,
    locale: "en_US",
    images: [image],
  };

  let openGraph: Metadata["openGraph"];
  if (opts.type === "article") {
    openGraph = {
      ...commonOpenGraph,
      type: "article",
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
      ...(opts.authors?.length ? { authors: opts.authors } : {}),
      ...(opts.section ? { section: opts.section } : {}),
      ...(opts.tags?.length ? { tags: opts.tags } : {}),
    };
  } else if (opts.type === "profile") {
    openGraph = {
      ...commonOpenGraph,
      type: "profile",
    };
  } else {
    openGraph = {
      ...commonOpenGraph,
      type: "website",
    };
  }

  const isPreviewDeployment = Boolean(
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
  );
  const robots: NonNullable<Metadata["robots"]> =
    opts.noIndex || isPreviewDeployment
      ? { index: false, follow: isPreviewDeployment ? false : opts.follow ?? true }
      : DEFAULT_ROBOTS;

  return {
    title: opts.absoluteTitle ? { absolute: rawTitle } : rawTitle,
    description: opts.description,
    keywords: opts.tags?.length ? opts.tags : siteConfig.metadata.keywords,
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": [
          { url: "/rss.xml", title: `${personName} Blog RSS Feed` },
        ],
      },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [image],
    },
    robots,
  };
}

export async function buildMetadata(
  opts: BuildMetadataOptions
): Promise<Metadata> {
  const siteConfig = await getSiteConfig();
  return createMetadata(siteConfig, opts);
}

export function getGeneratedOgImagePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${normalized.replace(/\/$/, "")}/opengraph-image`;
}
