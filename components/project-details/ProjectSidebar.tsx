import { Button } from "@/components/ui/button";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface ProjectSidebarProps {
  liveUrl?: string;
  sourceUrl?: string;
}

export function ProjectSidebar({ liveUrl, sourceUrl }: ProjectSidebarProps) {
  return (
    <Stack gap="sm">
      <Text as="h4" variant="label">
        Core Actions
      </Text>
      <Stack direction="wrap" gap="sm-md">
        {liveUrl && (
          <Button asChild variant="secondary" size="lg">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          </Button>
        )}
        {sourceUrl && (
          <Button asChild variant="outline-link" size="lg">
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              Source Code
            </a>
          </Button>
        )}
      </Stack>
    </Stack>
  );
}
