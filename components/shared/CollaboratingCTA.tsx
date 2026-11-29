import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import { DownloadCVButton } from "@/components/resume/DownloadCVButton";
import type { ResumeData } from "@/lib/types";

interface CollaboratingCTAProps {
  title?: string;
  description?: string;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  resumeData?: ResumeData;
}

export function CollaboratingCTA({
  title = "Interested in collaborating?",
  description = "I am always open to discussing architecture or potential leadership opportunities.",
  primaryActionLabel = "Download Resume",
  secondaryActionLabel = "Get in Touch",
  resumeData,
}: CollaboratingCTAProps) {
  return (
    <Card variant="callout" padding="lg">
      <Stack gap="sm-md" className="max-w-md text-center lg:text-left">
        <Text as="h3" variant="h3">
          {title}
        </Text>
        <Text variant="body">
          {description}
        </Text>
      </Stack>
      <Stack direction="wrap" justify="center" gap="sm-md" className="w-full lg:w-auto">
        <DownloadCVButton
          data={resumeData}
          label={primaryActionLabel}
          variant="ink"
          size="lg"
          className="w-full sm:w-auto"
        />
        <Button asChild variant="default" size="lg" className="w-full sm:w-auto">
          <Link href="/contact">
            {secondaryActionLabel}
          </Link>
        </Button>
      </Stack>
    </Card>
  );
}
