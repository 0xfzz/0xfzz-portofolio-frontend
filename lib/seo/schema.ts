import {
  getContactData,
  getEducationData,
  getExperiencesData,
  getOtherExperiencesData,
  getSiteConfig,
  getTechStackData,
} from "@/lib/content";
import type { Article, Project } from "@/lib/types";
import { getBaseUrl } from "@/lib/utils";

export type JsonLdObject = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface CollectionItem {
  name: string;
  path: string;
}

function absoluteUrl(path: string): string {
  const baseUrl = getBaseUrl();
  if (path === "/" || path === "") return baseUrl;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalized}`;
}

export async function getPersonSchema(): Promise<JsonLdObject> {
  const [siteConfig, contact, techStack, education, work, other] =
    await Promise.all([
      getSiteConfig(),
      getContactData(),
      getTechStackData(),
      getEducationData(),
      getExperiencesData(),
      getOtherExperiencesData(),
    ]);

  const baseUrl = getBaseUrl();
  const sameAs = contact.methods
    .map((method) => method.href)
    .filter((href) => /^https?:\/\//i.test(href));

  const knowsAbout = Array.from(
    new Set(
      [
        ...techStack.skills.hard,
        ...techStack.skills.soft,
        ...techStack.skills.tools,
        ...techStack.expertise.map((item) => item.title),
      ].filter((item) => item && item.trim() !== "")
    )
  );

  const current = [...work, ...other].filter((experience) =>
    /present/i.test(experience.period)
  );
  const worksFor = (current.length > 0 ? current : work.slice(0, 1)).map(
    (experience) => ({
      "@type": "Organization",
      name: experience.company,
    })
  );
  const alumniOf = education.map((item) => ({
    "@type": "EducationalOrganization",
    name: item.institution,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: siteConfig.metadata.name,
    alternateName: "0xfzz",
    url: baseUrl,
    jobTitle: siteConfig.hero.subtitle,
    description: siteConfig.summary,
    image: siteConfig.images.hero || `${baseUrl}/images/hero-avatar-256.jpg`,
    sameAs,
    knowsAbout,
    ...(alumniOf.length > 0 ? { alumniOf } : {}),
    ...(worksFor.length > 0 ? { worksFor } : {}),
  };
}

export async function getWebsiteSchema(): Promise<JsonLdObject> {
  const siteConfig = await getSiteConfig();
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: siteConfig.metadata.name,
    description: siteConfig.metadata.description,
    inLanguage: "en",
    publisher: { "@id": `${baseUrl}/#person` },
  };
}

export async function getProfilePageSchema(): Promise<JsonLdObject> {
  const siteConfig = await getSiteConfig();
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: siteConfig.metadata.title,
    description: siteConfig.metadata.description,
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#person` },
    mainEntity: { "@id": `${baseUrl}/#person` },
  };
}

export async function getBlogPostingSchema(
  article: Article
): Promise<JsonLdObject> {
  const siteConfig = await getSiteConfig();
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/blog/${article.slug}`;
  const image = article.image || `${url}/opengraph-image`;
  const tags = article.tags.filter((tag) => tag && tag.trim() !== "");

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}/#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.dateISO,
    dateModified: article.updatedISO ?? article.dateISO,
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteConfig.metadata.name,
    },
    publisher: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteConfig.metadata.name,
    },
    image: [image],
    keywords: tags.join(", "),
    articleSection: "Blog",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: "en",
  };
}

export async function getProjectSchema(
  project: Project
): Promise<JsonLdObject> {
  const siteConfig = await getSiteConfig();
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/projects/${project.slug}`;
  const image = project.image || `${url}/opengraph-image`;
  const technologies = project.technologies.filter(
    (tech) => tech && tech.trim() !== ""
  );
  const datePublished = project.dateISO ?? project.updatedISO;
  const dateModified = project.updatedISO ?? project.dateISO;

  const common: JsonLdObject = {
    "@context": "https://schema.org",
    name: project.title,
    description: project.description,
    url: project.liveUrl || url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [image],
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteConfig.metadata.name,
    },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    keywords: technologies.join(", "),
  };

  if (project.sourceUrl) {
    return {
      ...common,
      "@type": "SoftwareSourceCode",
      codeRepository: project.sourceUrl,
      programmingLanguage: technologies,
    };
  }

  return {
    ...common,
    "@type": "CreativeWork",
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getCollectionPageSchema(opts: {
  name: string;
  description: string;
  path: string;
  items: CollectionItem[];
}): JsonLdObject {
  const baseUrl = getBaseUrl();
  const url = absoluteUrl(opts.path);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": `${baseUrl}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: opts.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function getWebPageSchema(opts: {
  name: string;
  description: string;
  path: string;
}): JsonLdObject {
  const baseUrl = getBaseUrl();
  const url = absoluteUrl(opts.path);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#person` },
    inLanguage: "en",
  };
}
