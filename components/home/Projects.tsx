import Link from "next/link";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import type { ProjectSummary } from "@/lib/content";

export function Projects({
  projects,
  title = "Featured Projects",
  subtitle,
}: {
  projects: ProjectSummary[];
  title?: string;
  subtitle?: string;
}) {
  return (
    <Section id="projects" rhythm="section" border="top">
      <Container>
        <Stack
          direction="row"
          align="center"
          justify="between"
          gap="md"
          margin="bottom-sm"
        >
          <Stack gap="xs" className="max-w-xl">
            <Text as="h2" variant="label">
              {title}
            </Text>
            {subtitle && (
              <Text variant="subtitle">
                {subtitle}
              </Text>
            )}
          </Stack>
          <Button asChild variant="inline-action" size="inline">
            <Link href="/projects">
              View All
              <Icon name="ArrowRight" size="xs" motion="forward" />
            </Link>
          </Button>
        </Stack>

        <Stack gap="sm-md">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </Stack>
      </Container>
    </Section>
  );
}
