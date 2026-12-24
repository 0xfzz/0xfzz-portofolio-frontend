import { BlogList } from "@/components/blog/BlogList";
import { getArticleSummaries, getSiteConfig } from "@/lib/content";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getCollectionPageSchema } from "@/lib/seo/schema";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.blog === false) {
    return {
      title: "Page Not Found",
      description: "The requested page could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: siteConfig.navigation?.blog || "Blog",
    description:
      siteConfig.pages?.blog?.subtitle ||
      `Technical articles and insights from ${siteConfig.metadata.name}.`,
    path: "/blog",
  });
}

export default async function BlogPage() {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.blog === false) {
    notFound();
  }

  const articles = await getArticleSummaries();
  const title = siteConfig.pages?.blog?.title || "Blog";
  const description =
    siteConfig.pages?.blog?.subtitle ||
    `Technical articles and insights from ${siteConfig.metadata.name}.`;

  const collectionSchema = getCollectionPageSchema({
    name: title,
    description,
    path: "/blog",
    items: articles.map((article) => ({
      name: article.title,
      path: `/blog/${article.slug}`,
    })),
  });

  // Extract unique tags and sort them
  const allTags = articles.flatMap((article) => article.tags);
  const uniqueTags = ["All", ...Array.from(new Set(allTags)).sort()];

  return (
    <PageContainer>
      <JsonLd data={collectionSchema} />
      <BlogList
        articles={articles}
        uniqueTags={uniqueTags}
        title={title}
        subtitle={description}
      />
    </PageContainer>
  );
}
