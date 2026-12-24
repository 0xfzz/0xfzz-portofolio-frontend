import { Article, ArticleSummary, Project, ProjectSummary } from "../types";
import { getMarkdownFiles, getMarkdownBySlug } from "./core";

export const getArticles = async (): Promise<Article[]> => {
  const articles = await getMarkdownFiles<Article>("blog");
  return articles.filter(article => article.published !== false);
};

export const getArticleSummaries = async (): Promise<ArticleSummary[]> => {
  const articles = await getArticles();
  return articles.map(({ title, date, tags, slug, image, description, published }) => ({
    title,
    date,
    tags,
    slug,
    image,
    description,
    published,
  }));
};

export const getArticleBySlug = (slug: string) => getMarkdownBySlug<Article>("blog", slug);

export const getProjects = async (): Promise<Project[]> => {
  const projects = await getMarkdownFiles<Project>("projects");
  return projects.filter(project => project.published !== false);
};

export const getProjectSummaries = async (): Promise<ProjectSummary[]> => {
  const projects = await getProjects();
  return projects.map(({ title, description, image, slug, technologies, liveUrl, sourceUrl, published }) => ({
    title,
    description,
    image,
    slug,
    technologies,
    liveUrl,
    sourceUrl,
    published,
  }));
};

export const getProjectBySlug = (slug: string) => getMarkdownBySlug<Project>("projects", slug);
