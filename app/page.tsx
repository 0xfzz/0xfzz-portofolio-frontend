import { Hero } from "@/components/home/Hero";
import { AboutMe } from "@/components/home/AboutMe";
import { TechStack } from "@/components/home/TechStack";
import { Projects } from "@/components/home/Projects";
import { Container, Section, Stack } from "@/components/ui/layout";
import { getSiteConfig, getProjects, getTechStackData, getResumeData } from "@/lib/content";

export default async function Home() {
  const siteConfig = await getSiteConfig();
  const techStackData = await getTechStackData();
  const projects = await getProjects();
  const resumeData = await getResumeData();

  return (
    <main className="relative flex flex-col text-foreground">
      <Hero
        data={siteConfig.hero}
        resumeData={resumeData}
        resumeLabel="Download Resume"
        name={siteConfig.metadata.name}
        images={siteConfig.images}
      />
      <Section rhythm="section" border="top">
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
