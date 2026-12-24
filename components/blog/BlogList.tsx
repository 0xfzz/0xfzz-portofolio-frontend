"use client";

import { BlogCard } from "./BlogCard";
import { TagFilterGrid } from "@/components/shared/TagFilterGrid";
import { TagFilterHeader } from "@/components/shared/TagFilterHeader";
import { PageHeaderArt } from "@/components/layout/PageHeaderArt";
import type { ArticleSummary } from "@/lib/content";

interface BlogListProps {
  articles: ArticleSummary[];
  uniqueTags: string[];
  title?: string;
  subtitle?: string;
}

export function BlogList({
  articles,
  uniqueTags,
  title = "Writing & Insights",
  subtitle = "Deep dives into software architecture, security research, and the future of distributed systems.",
}: BlogListProps) {
  return (
    <TagFilterGrid
      items={articles}
      uniqueTags={uniqueTags}
      getTags={a => a.tags}
      getKey={a => a.slug}
      gridClassName="flex flex-col gap-3"
      emptyMessage="No articles found for this tag."
      header={(activeTag, onTagClick) => (
        <TagFilterHeader
          title={title}
          subtitle={subtitle}
          tags={uniqueTags}
          activeTag={activeTag}
          onTagClick={onTagClick}
          art={
            <PageHeaderArt
              src="/images/cat-blog-pixel.svg"
              width={147}
              height={158}
              mobileSrc="/images/cat-blog-mobile-pixel.svg"
              mobileWidth={105}
              mobileHeight={113}
              variant="wide"
            />
          }
        />
      )}
      renderItem={a => <BlogCard {...a} />}
    />
  );
}
