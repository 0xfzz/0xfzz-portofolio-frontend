"use client";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { TagFilterGrid } from "@/components/shared/TagFilterGrid";
import { TagFilterHeader } from "@/components/shared/TagFilterHeader";
import { PageHeaderArt } from "@/components/layout/PageHeaderArt";
import type { ProjectSummary } from "@/lib/content";

interface ProjectListProps {
  projects: ProjectSummary[];
  uniqueTags: string[];
  title?: string;
  subtitle?: string;
}

export function ProjectList({
  projects,
  uniqueTags,
  title = "Projects That I've Made",
  subtitle = "A curated selection of technical challenges, experimental systems, and functional applications built with modern stacks.",
}: ProjectListProps) {
  return (
    <TagFilterGrid
      items={projects}
      uniqueTags={uniqueTags}
      getTags={p => p.technologies}
      getKey={p => p.slug}
      gridClassName="flex flex-col gap-3"
      emptyMessage="No projects found for this tag."
      header={(activeTag, onTagClick) => (
        <TagFilterHeader
          title={title}
          subtitle={subtitle}
          tags={uniqueTags}
          activeTag={activeTag}
          onTagClick={onTagClick}
          art={
            <PageHeaderArt
              src="/images/cat-project-pixel.svg"
              width={159}
              height={149}
              mobileSrc="/images/cat-project-mobile-pixel.svg"
              mobileWidth={112}
              mobileHeight={105}
              variant="wide"
            />
          }
        />
      )}
      renderItem={p => <ProjectCard {...p} />}
    />
  );
}
