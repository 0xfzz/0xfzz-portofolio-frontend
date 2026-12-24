import { BlogCard } from "@/components/blog/BlogCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import type { ArticleSummary, ProjectSummary } from "@/lib/content";

export function RelatedArticles({ articles }: { articles: ArticleSummary[] }) {
  if (articles.length === 0) return null;

  return (
    <Section rhythm="section" border="top">
      <Stack gap="md">
        <Text as="h2" variant="h2">
          Related Articles
        </Text>
        <Stack gap="sm-md">
          {articles.map((article) => (
            <BlogCard
              key={article.slug}
              date={article.date}
              tags={article.tags}
              title={article.title}
              description={article.description}
              slug={article.slug}
            />
          ))}
        </Stack>
      </Stack>
    </Section>
  );
}

export function RelatedProjects({ projects }: { projects: ProjectSummary[] }) {
  if (projects.length === 0) return null;

  return (
    <Section rhythm="section" border="top">
      <Stack gap="md">
        <Text as="h2" variant="h2">
          Related Projects
        </Text>
        <Stack gap="sm-md">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              description={project.description}
              image={project.image}
              slug={project.slug}
              technologies={project.technologies}
            />
          ))}
        </Stack>
      </Stack>
    </Section>
  );
}
