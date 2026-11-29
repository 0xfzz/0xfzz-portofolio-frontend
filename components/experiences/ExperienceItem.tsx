import { Badge } from "@/components/ui/badge";
import { BulletDot, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface ExperienceItemProps {
  role: string;
  company: string;
  period: string;
  description: string[];
  tags: string[];
}

export function ExperienceItem({ role, company, period, description, tags }: ExperienceItemProps) {
  return (
    <Stack gap="sm-md" className="group">
      <Stack direction="col-md-row" align="md-baseline" justify="between" gap="sm">
        <Stack direction="wrap" align="baseline" gap="baseline">
          <Text as="h3" variant="h3">{role}</Text>
          <Text as="span" variant="subtitle">{company}</Text>
        </Stack>
        <Text as="span" variant="meta" whitespace="nowrap">
          {period}
        </Text>
      </Stack>

      <Stack as="ul" gap="sm">
        {description
          .filter((point) => point && point.trim() !== "")
          .map((point, i) => (
            <Stack key={i} as="li" direction="row" align="start" gap="sm-md">
              <BulletDot />
              <Text as="span" variant="body">
                {point}
              </Text>
            </Stack>
          ))}
      </Stack>

      <Stack direction="wrap" gap="sm" padding="top-xs">
        {tags
          .filter((tag) => tag && tag.trim() !== "")
          .map((tag) => (
            <Badge key={tag} variant="neutral" chip="experience">
              {tag}
            </Badge>
          ))}
      </Stack>
    </Stack>
  );
}
