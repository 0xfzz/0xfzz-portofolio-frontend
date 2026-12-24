import { ProjectList } from "@/components/projects/ProjectList";
import { getProjectSummaries, getSiteConfig } from "@/lib/content";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getCollectionPageSchema } from "@/lib/seo/schema";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.projects === false) {
    return {
      title: "Page Not Found",
      description: "The requested page could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: siteConfig.navigation?.projects || "Projects",
    description:
      siteConfig.pages?.projects?.subtitle ||
      `A showcase of projects built by ${siteConfig.metadata.name}.`,
    path: "/projects",
  });
}

export default async function ProjectsPage() {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.projects === false) {
    notFound();
  }

  const projects = await getProjectSummaries();
  const title = siteConfig.pages?.projects?.title || "Projects";
  const description =
    siteConfig.pages?.projects?.subtitle ||
    `A showcase of projects built by ${siteConfig.metadata.name}.`;

  const collectionSchema = getCollectionPageSchema({
    name: title,
    description,
    path: "/projects",
    items: projects.map((project) => ({
      name: project.title,
      path: `/projects/${project.slug}`,
    })),
  });

  // Extract unique technologies and sort them
  const allTech = projects.flatMap((project) => project.technologies);
  const uniqueTags = ["All", ...Array.from(new Set(allTech)).sort()];

  return (
    <PageContainer>
      <JsonLd data={collectionSchema} />
      <ProjectList
        projects={projects}
        uniqueTags={uniqueTags}
        title={title}
        subtitle={description}
      />
    </PageContainer>
  );
}
