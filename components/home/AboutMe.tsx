import React from "react";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface AboutMeProps {
  summary: string;
}

export function AboutMe({ summary }: AboutMeProps) {
  return (
    <Stack gap="xs" align="start" className="flex-1 min-w-0 text-left">
      <Text as="h2" variant="label">
        About
      </Text>
      <Text variant="body" whitespace="pre-line" measure="lg">
        {summary}
      </Text>
    </Stack>
  );
}
