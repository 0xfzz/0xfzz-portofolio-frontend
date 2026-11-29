import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface ProjectHeaderProps {
  title: string;
  technologies: string[];
  description: string;
  image?: string;
}

export function ProjectHeader({ title, technologies, description, image }: ProjectHeaderProps) {
  return (
    <Stack gap="md" margin="bottom-xl">
      <Button asChild variant="back" size="inline" className="self-start">
        <Link href="/projects">
          <Icon name="ArrowLeft" size="sm" motion="back" />
          Back to Projects
        </Link>
      </Button>

      <Stack gap="sm">
        <Stack direction="wrap" gap="sm">
          {technologies
            .filter((tech) => tech && tech.trim() !== "")
            .map((tech) => (
              <Badge key={tech} variant="neutral" chip="tag-sm">
                {tech}
              </Badge>
            ))}
        </Stack>

        <Text as="h1" variant="h1" measure="xl">
          {title}
        </Text>

        <Text variant="subtitle" measure="lg">
          {description}
        </Text>
      </Stack>

      {image && (
        <Card variant="media-article" className="w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </Card>
      )}
    </Stack>
  );
}
