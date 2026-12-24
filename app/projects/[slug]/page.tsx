import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectSummaries, getSiteConfig } from "@/lib/content";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectHeader } from "@/components/project-details/ProjectHeader";
import { ProjectSidebar } from "@/components/project-details/ProjectSidebar";
import { ProjectContent } from "@/components/project-details/ProjectContent";
import { Section } from "@/components/ui/layout";
import type { Metadata } from "next";

export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
  const projects = await getProjectSummaries();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const siteConfig = await getSiteConfig();

  if (!project || siteConfig.visibility?.projects === false) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | ${siteConfig.metadata.name}`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      images: project.image ? [{ url: project.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    },
    alternates: {
      canonical: `https://www.0xfzz.my.id/projects/${slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const siteConfig = await getSiteConfig();

  if (!project || siteConfig.visibility?.projects === false) {
    notFound();
  }

  return (
    <PageContainer>
      <ProjectHeader
        title={project.title}
        technologies={project.technologies}
        description={project.description}
        image={project.image}
      />

      {(project.liveUrl || project.sourceUrl) && (
        <Section rhythm="section" border="top">
          <ProjectSidebar
            sourceUrl={project.sourceUrl}
            liveUrl={project.liveUrl}
          />
        </Section>
      )}

      <Section rhythm="section" border="top">
        <ProjectContent
          technologies={project.technologies}
          content={project.body}
        />
      </Section>
    </PageContainer>
  );
}
