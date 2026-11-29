import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Grid, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface TechStackProps {
  data: {
    title: string;
    subtitle: string;
    skills: {
      hard: string[];
      soft: string[];
      tools: string[];
    };
    expertise: {
      title: string;
      icon: string;
    }[];
  };
}

export function TechStack({ data }: TechStackProps) {
  return (
    <Stack
      id="tech-stack"
      gap="sm"
      align="start"
      className="w-full md:w-80 lg:w-96 shrink-0 text-left"
    >
      <Text as="h2" variant="label">
        {data.title}
      </Text>

      <Stack direction="wrap" gap="xs">
        {data.skills.hard
          .filter((tech) => tech && tech.trim() !== "")
          .map((tech) => (
            <Badge key={tech} variant="secondary" chip="tag">
              {tech}
            </Badge>
          ))}
      </Stack>

      {data.expertise.length > 0 && (
        <Grid cols="2" gap="sm" className="w-full">
          {data.expertise.map((item) => (
            <Card
              key={item.title}
              variant="tile"
              padding="sm"
              interactive="group"
            >
              <Stack margin="bottom-xs">
                <Icon name={item.icon} fallback="Layers" size="lg" tone="dim" />
              </Stack>
              <Text as="h3" variant="label">
                {item.title}
              </Text>
            </Card>
          ))}
        </Grid>
      )}
    </Stack>
  );
}
