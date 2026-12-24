import { ImageResponse } from "next/og";
import {
  getProjectBySlug,
  getProjectSummaries,
  getSiteConfig,
} from "@/lib/content";
import { getBaseUrl } from "@/lib/utils";
import {
  loadOgFonts,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgCard,
} from "@/lib/og-image";

export const alt = "Faiz Nurdiana — Project";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
  const projects = await getProjectSummaries();
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, siteConfig] = await Promise.all([
    getProjectBySlug(slug),
    getSiteConfig(),
  ]);
  const domain = new URL(getBaseUrl()).host.replace(/^www\./, "");
  const technologies =
    project?.technologies.filter((tech) => tech && tech.trim() !== "") ?? [];

  return new ImageResponse(
    renderOgCard({
      prompt: `$ cat projects/${slug}.md`,
      eyebrow: "PROJECT",
      title: project?.title ?? "Projects",
      subtitle: project?.description,
      meta: [project?.date, domain].filter(Boolean) as string[],
      tags: technologies,
      brand: `${siteConfig.metadata.name} · ${domain}`,
    }),
    {
      ...OG_SIZE,
      fonts: await loadOgFonts(),
    }
  );
}
