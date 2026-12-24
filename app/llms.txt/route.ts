import {
  getArticleSummaries,
  getContactData,
  getProjectSummaries,
  getSiteConfig,
  getTechStackData,
} from "@/lib/content";
import { getBaseUrl } from "@/lib/utils";

export const dynamic = "force-static";

function formatUrl(url: string, baseUrl: string): string {
  if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${baseUrl}${path}`;
}

export async function GET() {
  const [siteConfig, contact, techStack, projects, articles] =
    await Promise.all([
      getSiteConfig(),
      getContactData(),
      getTechStackData(),
      getProjectSummaries(),
      getArticleSummaries(),
    ]);
  const baseUrl = getBaseUrl();

  const interests = Array.from(
    new Set([
      ...techStack.skills.hard,
      ...techStack.expertise.map((item) => item.title),
    ])
  ).filter(Boolean);

  const socials = contact.methods.map(
    (method) => `- ${method.platform}: ${formatUrl(method.href, baseUrl)}`
  );

  const lines = [
    `# ${siteConfig.metadata.name}`,
    siteConfig.hero.subtitle,
    "",
    "## About",
    siteConfig.summary,
    "",
    "## Website",
    baseUrl,
    "",
    "## Core Interests",
    ...interests.map((item) => `- ${item}`),
    "",
    "## Projects",
    ...(projects.length > 0
      ? projects.map(
          (project) =>
            `- [${project.title}](${baseUrl}/projects/${project.slug}): ${project.description}`
        )
      : ["- No projects published yet."]),
    "",
    "## Blog",
    ...(articles.length > 0
      ? articles.map(
          (article) =>
            `- [${article.title}](${baseUrl}/blog/${article.slug}): ${article.description}`
        )
      : ["- No articles published yet."]),
    "",
    "## Contact & Socials",
    ...socials,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=604800, stale-while-revalidate=86400",
    },
  });
}
