import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AboutMe } from "@/components/home/AboutMe";
import { TechStack } from "@/components/home/TechStack";
import { Projects } from "@/components/home/Projects";
import { Container, Section, Stack } from "@/components/ui/layout";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getSiteConfig,
  getProjectSummaries,
  getTechStackData,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { getProfilePageSchema } from "@/lib/seo/schema";

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();
  return buildMetadata({
    title: siteConfig.metadata.title,
    absoluteTitle: true,
    description: siteConfig.metadata.description,
    path: "/",
    type: "profile",
  });
}

export default async function Home() {
  const [siteConfig, techStackData, projects, profilePageSchema] =
    await Promise.all([
      getSiteConfig(),
      getTechStackData(),
      getProjectSummaries(),
      getProfilePageSchema(),
    ]);

  return (
    <main className="relative flex flex-col text-foreground">
      <JsonLd data={profilePageSchema} />
      <Hero
        data={siteConfig.hero}
        resumeLabel="Download Resume"
        name={siteConfig.metadata.name}
        images={siteConfig.images}
      />
      <Section rhythm="section">
        <Container>
          <Stack direction="col-md-row" align="start" justify="between" gap="lg">
            <AboutMe summary={siteConfig.summary} />
            {siteConfig.visibility?.techStack !== false && (
              <TechStack data={techStackData} />
            )}
          </Stack>
        </Container>
      </Section>
      {siteConfig.visibility?.projects !== false && (
        <Projects
          projects={projects}
          title={siteConfig.pages?.home?.projects?.title}
          subtitle={siteConfig.pages?.home?.projects?.subtitle}
        />
      )}
    </main>
  );
}
