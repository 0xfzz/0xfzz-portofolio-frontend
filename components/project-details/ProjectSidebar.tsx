import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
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
              <Icon name="ExternalLink" size="xs" motion="up-right" />
            </a>
          </Button>
        )}
        {sourceUrl && (
          <Button asChild variant="outline-link" size="lg">
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              Source Code
              <Icon name="ExternalLink" size="xs" motion="up-right" />
            </a>
          </Button>
        )}
      </Stack>
    </Stack>
  );
}
