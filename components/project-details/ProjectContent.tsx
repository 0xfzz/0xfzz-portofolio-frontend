import { Badge } from "@/components/ui/badge";
import { Section, Stack } from "@/components/ui/layout";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { Text } from "@/components/ui/typography";

interface ProjectContentProps {
  technologies: string[];
  content: string;
}

export function ProjectContent({ technologies, content }: ProjectContentProps) {
  return (
    <Stack gap="lg">
      <div className="w-full">
        <MarkdownRenderer content={content} />
      </div>

      <Section rhythm="top-md" border="top">
        <Stack gap="sm-md">
          <Text as="h4" variant="label">
            Technologies Leveraged
          </Text>
          <Stack direction="wrap" gap="sm">
            {technologies
              .filter((tech) => tech && tech.trim() !== "")
              .map((tech) => (
                <Badge key={tech} variant="secondary" chip="tech">
                  {tech}
                </Badge>
              ))}
          </Stack>
        </Stack>
      </Section>
    </Stack>
  );
}
