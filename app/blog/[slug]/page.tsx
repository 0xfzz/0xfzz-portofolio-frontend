import { BlogDetailHeader } from "@/components/blog/BlogDetailHeader";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { RelatedArticles } from "@/components/shared/RelatedItems";
import { JsonLd } from "@/components/seo/JsonLd";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import {
  getArticleBySlug,
  getArticleSummaries,
  getRelatedArticles,
  getSiteConfig,
} from "@/lib/content";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/ui/layout";
import { buildMetadata, getGeneratedOgImagePath } from "@/lib/seo";
import { getBlogPostingSchema, getBreadcrumbSchema } from "@/lib/seo/schema";
import type { Metadata } from "next";

export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
  const articles = await getArticleSummaries();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  const siteConfig = await getSiteConfig();

  if (!article || siteConfig.visibility?.blog === false) {
    return {
      title: "Article Not Found",
      description: "The requested article could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const tags = article.tags.filter((tag) => tag && tag.trim() !== "");

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${slug}`,
    type: "article",
    image: article.image || getGeneratedOgImagePath(`/blog/${slug}`),
    imageAlt: `${article.title} — ${siteConfig.metadata.name}`,
    ...(article.image ? {} : { imageWidth: 1200, imageHeight: 630 }),
    publishedTime: article.dateISO,
    modifiedTime: article.updatedISO ?? article.dateISO,
    authors: [siteConfig.metadata.name],
    section: "Blog",
    tags,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, siteConfig] = await Promise.all([
    getArticleBySlug(slug),
    getSiteConfig(),
  ]);

  if (!article || siteConfig.visibility?.blog === false) {
    notFound();
  }

  const [related, blogPostingSchema] = await Promise.all([
    getRelatedArticles(slug),
    getBlogPostingSchema(article),
  ]);

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path: `/blog/${slug}` },
  ];

  return (
    <PageContainer>
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbItems),
          blogPostingSchema,
        ]}
      />
      <article>
        <Breadcrumbs items={breadcrumbItems} />
        <BlogDetailHeader
          title={article.title}
          date={article.date}
          tags={article.tags}
          image={article.image}
        />

        <Section rhythm="section" border="top" className="w-full">
          <MarkdownRenderer content={article.body} />
        </Section>
      </article>
      <RelatedArticles articles={related} />
    </PageContainer>
  );
}
