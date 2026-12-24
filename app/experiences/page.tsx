import { ExperienceItem } from "@/components/experiences/ExperienceItem";
import { EducationSection } from "@/components/experiences/EducationSection";
import { AwardsSection } from "@/components/experiences/AwardsSection";
import { CollaboratingCTA } from "@/components/shared/CollaboratingCTA";
import {
  getExperiencesData,
  getOtherExperiencesData,
  getSiteConfig,
  getEducationData,
  getAwardsData,
} from "@/lib/content";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageHeaderArt } from "@/components/layout/PageHeaderArt";
import { Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import type { Metadata } from "next";
import { Experience } from "@/lib/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/seo/schema";

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.experiences === false) {
    return {
      title: "Page Not Found",
      description: "The requested page could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: siteConfig.navigation?.experiences || "Experiences",
    description:
      siteConfig.pages?.experiences?.subtitle ||
      `Explore the professional journey of ${siteConfig.metadata.name}.`,
    path: "/experiences",
  });
}

export default async function ExperiencesPage() {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.experiences === false) {
    notFound();
  }

  const experiences = await getExperiencesData();
  const otherExperiences = await getOtherExperiencesData();
  const educationData = await getEducationData();
  const awardsData = await getAwardsData();
  const pageTitle = siteConfig.pages?.experiences?.title || "Experience";
  const pageDescription =
    siteConfig.pages?.experiences?.subtitle ||
    `Explore the professional journey of ${siteConfig.metadata.name}.`;
  const webPageSchema = getWebPageSchema({
    name: pageTitle,
    description: pageDescription,
    path: "/experiences",
  });

  return (
    <PageContainer>
      <JsonLd data={webPageSchema} />
      <PageHeader
        title={pageTitle}
        subtitle={siteConfig.pages?.experiences?.subtitle}
        art={
          <PageHeaderArt
            src="/images/cat-bucket-pixel.svg"
            width={158}
            height={145}
            mobileSrc="/images/cat-bucket-mobile-pixel.svg"
            mobileWidth={110}
            mobileHeight={102}
            variant="wide"
          />
        }
      />

      <Section rhythm="section" border="top">
        <Stack gap="md">
          <Text as="h4" variant="label">
            {siteConfig.pages?.experiences?.sections?.work || "Work Experience"}
          </Text>
          <Stack gap="lg">
            {experiences.map((exp: Experience, index: number) => (
              <ExperienceItem key={index} {...exp} />
            ))}
          </Stack>
        </Stack>
      </Section>

      {otherExperiences.length > 0 && (
        <Section rhythm="section" border="top">
          <Stack gap="md">
            <Text as="h4" variant="label">
              {siteConfig.pages?.experiences?.sections?.other || "Other Experience"}
            </Text>
            <Stack gap="lg">
              {otherExperiences.map((exp: Experience, index: number) => (
                <ExperienceItem key={index} {...exp} />
              ))}
            </Stack>
          </Stack>
        </Section>
      )}

      <EducationSection
        data={educationData}
        title={siteConfig.pages?.experiences?.sections?.education}
      />
      <AwardsSection
        data={awardsData}
        title={siteConfig.pages?.experiences?.sections?.awards}
      />
      <Section rhythm="section" border="top">
        <CollaboratingCTA />
      </Section>
    </PageContainer>
  );
}
