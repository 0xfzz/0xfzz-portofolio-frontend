import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  slug: string;
  technologies: string[];
}

export function ProjectCard({ title, description, image, slug, technologies }: ProjectCardProps) {
  const featuredTech = technologies.filter((tech) => tech && tech.trim() !== "").slice(0, 1);

  return (
    <Link href={`/projects/${slug}`} className="block group">
      <Card variant="interactive" padding="md">
        <Stack direction="col-md-row" gap="md" align="md-center">
          {image && (
            <div className="w-full md:w-48 shrink-0">
              <Card variant="media-card">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover"
                />
              </Card>
            </div>
          )}

          <Stack gap="xs" className="flex-1 min-w-0">
            <Stack direction="row" align="baseline" justify="between" gap="md">
              <Stack direction="row" align="center" gap="xs" className="min-w-0">
                <Text as="h3" variant="h3" tone="link" hover="link-underline">
                  {title}
                </Text>
                <Icon name="ArrowRight" size="xs" tone="link" motion="forward" />
              </Stack>
              {featuredTech.length > 0 && (
                <Stack direction="row" gap="xs" className="shrink-0">
                  {featuredTech.map((tech) => (
                    <Badge key={tech} variant="neutral" chip="meta-tag">
                      {tech}
                    </Badge>
                  ))}
                </Stack>
              )}
            </Stack>
            <Text variant="body" clamp="2">
              {description}
            </Text>
          </Stack>
        </Stack>
      </Card>
    </Link>
  );
}
