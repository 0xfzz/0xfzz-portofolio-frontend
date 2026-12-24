import { ImageResponse } from "next/og";
import {
  getArticleBySlug,
  getArticleSummaries,
  getSiteConfig,
} from "@/lib/content";
import { getBaseUrl } from "@/lib/utils";
import {
  loadOgFonts,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgCard,
} from "@/lib/og-image";

export const alt = "Faiz Nurdiana — Blog article";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
  const articles = await getArticleSummaries();
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, siteConfig] = await Promise.all([
    getArticleBySlug(slug),
    getSiteConfig(),
  ]);
  const domain = new URL(getBaseUrl()).host.replace(/^www\./, "");
  const tags =
    article?.tags.filter((tag) => tag && tag.trim() !== "") ?? [];

  return new ImageResponse(
    renderOgCard({
      prompt: `$ cat blog/${slug}.md`,
      eyebrow: "BLOG POST",
      title: article?.title ?? "Blog",
      subtitle: article?.description,
      meta: [article?.date, domain].filter(Boolean) as string[],
      tags,
      brand: `${siteConfig.metadata.name} · ${domain}`,
    }),
    {
      ...OG_SIZE,
      fonts: await loadOgFonts(),
    }
  );
}
