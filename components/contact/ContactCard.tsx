import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface ContactCardProps {
  icon: string;
  title: string;
  subtext: string;
  href: string;
}

export function ContactCard({ icon, title, subtext, href }: ContactCardProps) {
  return (
    <Card asChild variant="interactive" padding="md" interactive="group">
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Stack direction="row" align="center" gap="md">
          <Icon name={icon} fallback="Mail" frame="tile" size="lg" />
          <Stack gap="2xs">
            <Text as="h3" variant="h3" hover="ink">
              {title}
            </Text>
            <Text variant="body" hover="foreground">
              {subtext}
            </Text>
          </Stack>
        </Stack>
      </a>
    </Card>
  );
}
