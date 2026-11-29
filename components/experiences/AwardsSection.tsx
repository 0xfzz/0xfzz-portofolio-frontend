import { Card } from "@/components/ui/card";
import { Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface AwardItemProps {
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export function AwardsSection({
  data,
  title = "Awards & Recognitions",
}: {
  data: AwardItemProps[];
  title?: string;
}) {
  return (
    <Section rhythm="section" border="top">
      <Stack gap="md">
        <Text as="h4" variant="label">
          {title}
        </Text>
        <Stack gap="sm-md">
          {data.map((award, index) => (
            <Card key={index} variant="subtle" padding="md">
              <Stack gap="xs">
                <Stack direction="row" justify="between" align="baseline" gap="md">
                  <Text as="h3" variant="h3">{award.title}</Text>
                  <Text as="span" variant="meta" whitespace="nowrap">
                    {award.date}
                  </Text>
                </Stack>
                <Text variant="subtitle">
                  Issued by {award.issuer}
                </Text>
                <Text variant="body">
                  {award.description}
                </Text>
              </Stack>
            </Card>
          ))}
        </Stack>
      </Stack>
    </Section>
  );
}
