import { Article, ArticleSummary, Project, ProjectSummary } from "../types";
import { getMarkdownFiles, getMarkdownBySlug } from "./core";

type RawArticle = Omit<Article, "dateISO" | "updatedISO">;
type RawProject = Omit<Project, "dateISO" | "updatedISO">;

/**
 * Normalize a human-readable or ISO frontmatter date to an ISO-8601 UTC string.
 * Date-only values are interpreted as UTC so builds are deterministic across timezones.
 */
export function parseContentDate(value: unknown, context = "content date"): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Invalid ${context}: expected a non-empty date string`);
  }

  const raw = value.trim();
  const hasExplicitZone =
    /(?:Z|[+-]\d{2}:?\d{2}|\b(?:UTC|GMT)\b)$/i.test(raw);
  const hasTime = /\d{1,2}:\d{2}/.test(raw);

  let candidate = raw;
  if (!hasExplicitZone) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      candidate = `${raw}T00:00:00.000Z`;
    } else if (hasTime) {
      candidate = `${raw}Z`;
    } else {
      candidate = `${raw} UTC`;
    }
  }

  const date = new Date(candidate);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ${context}: "${value}" is not a parseable date`);
  }

  return date.toISOString();
}

function normalizeArticle(article: RawArticle): Article {
  const context = `article "${article.slug}"`;
  return {
    ...article,
    dateISO: parseContentDate(article.date, `${context} date`),
    ...(article.updated
      ? { updatedISO: parseContentDate(article.updated, `${context} updated date`) }
      : {}),
  };
}

function normalizeProject(project: RawProject): Project {
  const context = `project "${project.slug}"`;
  const dateISO = project.date
    ? parseContentDate(project.date, `${context} date`)
    : undefined;
  const updatedISO = project.updated
    ? parseContentDate(project.updated, `${context} updated date`)
    : undefined;

  return {
    ...project,
    ...(dateISO ? { dateISO } : {}),
    ...(updatedISO ? { updatedISO } : {}),
  };
}

export const getArticles = async (): Promise<Article[]> => {
  const articles = await getMarkdownFiles<RawArticle>("blog");
  return articles
    .filter((article) => article.published !== false)
    .map(normalizeArticle);
};

export const getArticleSummaries = async (): Promise<ArticleSummary[]> => {
  const articles = await getArticles();
  return articles.map(
    ({
      title,
      date,
      dateISO,
      updated,
      updatedISO,
      tags,
      slug,
      image,
      description,
      published,
    }) => ({
      title,
      date,
      dateISO,
      updated,
      updatedISO,
      tags,
      slug,
      image,
      description,
      published,
    })
  );
};

export const getArticleBySlug = async (slug: string): Promise<Article | null> => {
  const article = await getMarkdownBySlug<RawArticle>("blog", slug);
  if (!article) return null;
  if (article.published === false) return null;
  return normalizeArticle(article);
};

export const getProjects = async (): Promise<Project[]> => {
  const projects = await getMarkdownFiles<RawProject>("projects");
  return projects
    .filter((project) => project.published !== false)
    .map(normalizeProject);
};

export const getProjectSummaries = async (): Promise<ProjectSummary[]> => {
  const projects = await getProjects();
  return projects.map(
    ({
      title,
      description,
      date,
      dateISO,
      updated,
      updatedISO,
      image,
      slug,
      technologies,
      liveUrl,
      sourceUrl,
      published,
    }) => ({
      title,
      description,
      date,
      dateISO,
      updated,
      updatedISO,
      image,
      slug,
      technologies,
      liveUrl,
      sourceUrl,
      published,
    })
  );
};

export const getProjectBySlug = async (slug: string): Promise<Project | null> => {
  const project = await getMarkdownBySlug<RawProject>("projects", slug);
  if (!project) return null;
  if (project.published === false) return null;
  return normalizeProject(project);
};

export const getRelatedArticles = async (
  slug: string,
  limit = 3
): Promise<ArticleSummary[]> => {
  const articles = await getArticleSummaries();
  const current = articles.find((article) => article.slug === slug);
  if (!current) return [];

  const currentTags = new Set(
    current.tags.filter(Boolean).map((tag) => tag.toLowerCase())
  );

  return articles
    .filter((article) => article.slug !== slug)
    .map((article) => ({
      article,
      score: article.tags.filter((tag) =>
        currentTags.has(tag.toLowerCase())
      ).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || b.article.dateISO.localeCompare(a.article.dateISO)
    )
    .slice(0, limit)
    .map((entry) => entry.article);
};

export const getRelatedProjects = async (
  slug: string,
  limit = 3
): Promise<ProjectSummary[]> => {
  const projects = await getProjectSummaries();
  const current = projects.find((project) => project.slug === slug);
  if (!current) return [];

  const currentTech = new Set(
    current.technologies.filter(Boolean).map((tech) => tech.toLowerCase())
  );

  return projects
    .filter((project) => project.slug !== slug)
    .map((project) => ({
      project,
      score: project.technologies.filter((tech) =>
        currentTech.has(tech.toLowerCase())
      ).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.project.dateISO ?? "").localeCompare(a.project.dateISO ?? "")
    )
    .slice(0, limit)
    .map((entry) => entry.project);
};
