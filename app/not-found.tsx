import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageHeaderArt } from "@/components/layout/PageHeaderArt";
import { Button } from "@/components/ui/button";
import { Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageContainer>
      <PageHeader
        title="Page Not Found"
        subtitle="The page you are looking for does not exist or has been moved."
        art={
          <PageHeaderArt
            src="/images/cat-orange-sit-pixel.svg"
            width={67}
            height={105}
            variant="tall"
          />
        }
      />
      <Section rhythm="section" border="top">
        <Stack gap="md">
          <Text variant="body">Try one of these pages instead:</Text>
          <Stack direction="wrap" gap="sm-md">
            <Button asChild variant="default" size="lg">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/projects">Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/blog">Blog</Link>
            </Button>
          </Stack>
        </Stack>
      </Section>
    </PageContainer>
  );
}
