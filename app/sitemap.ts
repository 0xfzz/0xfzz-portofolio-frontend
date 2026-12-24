import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/utils";
import {
  getArticleSummaries,
  getContentLastModified,
  getProjectSummaries,
  getSiteConfig,
} from "@/lib/content";

export const dynamic = "force-static";

function latestDate(dates: Array<string | undefined>): string | undefined {
  let latest: number | undefined;
  let latestIso: string | undefined;

  for (const value of dates) {
    if (!value) continue;
    const timestamp = Date.parse(value);
    if (Number.isNaN(timestamp)) continue;
    if (latest === undefined || timestamp > latest) {
      latest = timestamp;
      latestIso = new Date(timestamp).toISOString();
    }
  }

  return latestIso;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [siteConfig, contentLastModified] = await Promise.all([
    getSiteConfig(),
    Promise.resolve(getContentLastModified()),
  ]);
  const baseUrl = getBaseUrl();

  const projects =
    siteConfig.visibility?.projects !== false
      ? await getProjectSummaries()
      : [];
  const articles =
    siteConfig.visibility?.blog !== false ? await getArticleSummaries() : [];

  const projectLastModified = latestDate(
    projects.map((project) => project.updatedISO ?? project.dateISO)
  );
  const articleLastModified = latestDate(
    articles.map((article) => article.updatedISO ?? article.dateISO)
  );
  const newestContent = latestDate([
    contentLastModified,
    projectLastModified,
    articleLastModified,
  ]);

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      ...(newestContent ? { lastModified: newestContent } : {}),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  if (siteConfig.visibility?.experiences !== false) {
    routes.push({
      url: `${baseUrl}/experiences`,
      ...(contentLastModified ? { lastModified: contentLastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  if (siteConfig.visibility?.contact !== false) {
    routes.push({
      url: `${baseUrl}/contact`,
      ...(contentLastModified ? { lastModified: contentLastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  if (siteConfig.visibility?.projects !== false) {
    routes.push({
      url: `${baseUrl}/projects`,
      ...(projectLastModified ?? contentLastModified
        ? { lastModified: projectLastModified ?? contentLastModified }
        : {}),
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const project of projects) {
      const lastModified =
        project.updatedISO ?? project.dateISO ?? contentLastModified;
      routes.push({
        url: `${baseUrl}/projects/${project.slug}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
        images: [
          project.image || `${baseUrl}/projects/${project.slug}/opengraph-image`,
        ],
      });
    }
  }

  if (siteConfig.visibility?.blog !== false) {
    routes.push({
      url: `${baseUrl}/blog`,
      ...(articleLastModified ?? contentLastModified
        ? { lastModified: articleLastModified ?? contentLastModified }
        : {}),
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const article of articles) {
      const lastModified =
        article.updatedISO ?? article.dateISO ?? contentLastModified;
      routes.push({
        url: `${baseUrl}/blog/${article.slug}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
        images: [
          article.image || `${baseUrl}/blog/${article.slug}/opengraph-image`,
        ],
      });
    }
  }

  return routes;
}
