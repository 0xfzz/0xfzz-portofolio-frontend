import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getProjectSummaries,
  getRelatedProjects,
  getSiteConfig,
} from "@/lib/content";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectHeader } from "@/components/project-details/ProjectHeader";
import { ProjectSidebar } from "@/components/project-details/ProjectSidebar";
import { ProjectContent } from "@/components/project-details/ProjectContent";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { RelatedProjects } from "@/components/shared/RelatedItems";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/layout";
import { buildMetadata, getGeneratedOgImagePath } from "@/lib/seo";
import { getBreadcrumbSchema, getProjectSchema } from "@/lib/seo/schema";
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
      description: "The requested project could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const technologies = project.technologies.filter(
    (tech) => tech && tech.trim() !== ""
  );

  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
    type: "article",
    image: project.image || getGeneratedOgImagePath(`/projects/${slug}`),
    imageAlt: `${project.title} — ${siteConfig.metadata.name}`,
    ...(project.image ? {} : { imageWidth: 1200, imageHeight: 630 }),
    ...(project.dateISO ? { publishedTime: project.dateISO } : {}),
    ...(project.updatedISO ?? project.dateISO
      ? { modifiedTime: project.updatedISO ?? project.dateISO }
      : {}),
    authors: [siteConfig.metadata.name],
    section: "Projects",
    tags: technologies,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, siteConfig] = await Promise.all([
    getProjectBySlug(slug),
    getSiteConfig(),
  ]);

  if (!project || siteConfig.visibility?.projects === false) {
    notFound();
  }

  const [related, projectSchema] = await Promise.all([
    getRelatedProjects(slug),
    getProjectSchema(project),
  ]);

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${slug}` },
  ];

  return (
    <PageContainer>
      <JsonLd
        data={[getBreadcrumbSchema(breadcrumbItems), projectSchema]}
      />
      <Breadcrumbs items={breadcrumbItems} />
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
      <RelatedProjects projects={related} />
    </PageContainer>
  );
}
