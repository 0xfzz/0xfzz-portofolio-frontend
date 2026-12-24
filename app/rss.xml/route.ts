import { getArticleSummaries, getSiteConfig } from "@/lib/content";
import { getBaseUrl } from "@/lib/utils";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const [siteConfig, articles] = await Promise.all([
    getSiteConfig(),
    getArticleSummaries(),
  ]);
  const baseUrl = getBaseUrl();
  const sorted = [...articles].sort((a, b) =>
    b.dateISO.localeCompare(a.dateISO)
  );
  const latestDate =
    sorted[0]?.updatedISO ?? sorted[0]?.dateISO ?? undefined;
  const channelDescription =
    siteConfig.pages?.blog?.subtitle ||
    `Technical articles and insights from ${siteConfig.metadata.name}.`;

  const items = sorted
    .map((article) => {
      const url = `${baseUrl}/blog/${article.slug}`;
      const categories = article.tags
        .filter((tag) => tag && tag.trim() !== "")
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(article.dateISO).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(article.description)}</description>`,
        ...(categories ? [categories] : []),
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${siteConfig.metadata.name} Blog`)}</title>`,
    `    <link>${escapeXml(`${baseUrl}/blog`)}</link>`,
    `    <description>${escapeXml(channelDescription)}</description>`,
    "    <language>en-us</language>",
    `    <atom:link href="${escapeXml(`${baseUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    ...(latestDate
      ? [`    <lastBuildDate>${new Date(latestDate).toUTCString()}</lastBuildDate>`]
      : []),
    items,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=31536000, stale-while-revalidate=604800",
    },
  });
}
