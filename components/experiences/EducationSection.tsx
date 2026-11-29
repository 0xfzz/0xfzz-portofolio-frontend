import { Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface EducationItemProps {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export function EducationSection({
  data,
  title = "Education",
}: {
  data: EducationItemProps[];
  title?: string;
}) {
  return (
    <Section rhythm="section" border="top">
      <Stack gap="md">
        <Text as="h4" variant="label">
          {title}
        </Text>
        <Stack gap="md">
          {data.map((edu, index) => (
            <Stack
              key={index}
              direction="col-md-row"
              align="md-baseline"
              justify="between"
              gap="sm"
            >
              <div>
                <Text as="h3" variant="h3">{edu.institution}</Text>
                <Text variant="subtitle">{edu.degree}</Text>
              </div>
              <div className="text-right md:text-right">
                <Text variant="meta">{edu.period}</Text>
                <Text variant="meta">{edu.location}</Text>
              </div>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Section>
  );
}
