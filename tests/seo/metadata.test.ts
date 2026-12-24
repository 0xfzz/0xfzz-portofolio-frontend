import { describe, expect, it, vi } from "vitest";
import type { Metadata } from "next";

vi.mock("next/font/google", () => ({
  Inter: () => ({ variable: "--font-inter" }),
  Fira_Code: () => ({ variable: "--font-fira-code" }),
}));

import { generateMetadata as rootMetadata } from "@/app/layout";
import { generateMetadata as homeMetadata } from "@/app/page";
import { generateMetadata as projectsMetadata } from "@/app/projects/page";
import { generateMetadata as projectMetadata } from "@/app/projects/[slug]/page";
import { generateMetadata as blogMetadata } from "@/app/blog/page";
import { generateMetadata as articleMetadata } from "@/app/blog/[slug]/page";
import { generateMetadata as experiencesMetadata } from "@/app/experiences/page";
import { generateMetadata as contactMetadata } from "@/app/contact/page";
import { generateMetadata as componentsMetadata } from "@/app/components/page";
import { getArticleSummaries, getProjectSummaries } from "@/lib/content";

function assertCompleteMetadata(
  metadata: Metadata,
  expected: {
    path?: string;
    noIndex?: boolean;
    type?: string;
  } = {}
) {
  const title = metadata.title;
  const hasTitle =
    typeof title === "string" ||
    (typeof title === "object" &&
      title !== null &&
      ("absolute" in title || "default" in title));
  expect(hasTitle).toBe(true);
  expect(typeof metadata.description).toBe("string");
  expect((metadata.description as string).length).toBeGreaterThan(0);

  if (expected.path) {
    expect(metadata.alternates?.canonical).toBe(expected.path);
    const openGraph = metadata.openGraph as Record<string, unknown> | undefined;
    expect(openGraph?.url).toBe(expected.path);
    expect(openGraph?.siteName).toBeTruthy();
    expect(openGraph?.locale).toBeTruthy();
    if (expected.type) {
      expect(openGraph?.type).toBe(expected.type);
    }
    expect(Array.isArray(openGraph?.images)).toBe(true);
    expect((openGraph?.images as unknown[]).length).toBeGreaterThan(0);
  }

  const twitter = metadata.twitter as Record<string, unknown> | undefined;
  expect(twitter?.card).toBe("summary_large_image");
  expect(Array.isArray(twitter?.images)).toBe(true);

  if (expected.noIndex) {
    const robots = metadata.robots as Record<string, unknown>;
    expect(robots.index).toBe(false);
  }
}

describe("root layout metadata", () => {
  it("sets metadataBase, title template, robots defaults, and no canonical", async () => {
    const metadata = await rootMetadata();
    expect(metadata.metadataBase).toBeInstanceOf(URL);
    expect(metadata.metadataBase?.toString()).toBe("https://www.0xfzz.my.id/");
    expect(metadata.alternates?.canonical).toBeUndefined();

    const title = metadata.title as {
      default?: string;
      template?: string;
    };
    expect(title.default).toBe(
      "Faiz Nurdiana | Backend Developer & Cybersecurity Enthusiast"
    );
    expect(title.template).toBe("%s | Faiz Nurdiana");
    expect(Array.isArray(metadata.keywords)).toBe(true);
    expect((metadata.keywords as string[]).length).toBeGreaterThan(0);
    expect(metadata.manifest).toBe("/manifest.webmanifest");
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
  });
});

describe("page metadata completeness", () => {
  it("homepage uses the absolute site title and profile type", async () => {
    const metadata = await homeMetadata();
    expect(metadata.title).toEqual({
      absolute: "Faiz Nurdiana | Backend Developer & Cybersecurity Enthusiast",
    });
    assertCompleteMetadata(metadata, { path: "/", type: "profile" });
  });

  it("index pages have self canonicals and distinct titles", async () => {
    const [projects, blog, experiences, contact] = await Promise.all([
      projectsMetadata(),
      blogMetadata(),
      experiencesMetadata(),
      contactMetadata(),
    ]);

    assertCompleteMetadata(projects, { path: "/projects", type: "website" });
    assertCompleteMetadata(blog, { path: "/blog", type: "website" });
    assertCompleteMetadata(experiences, {
      path: "/experiences",
      type: "website",
    });
    assertCompleteMetadata(contact, { path: "/contact", type: "website" });

    expect(projects.title).toBe("Projects");
    expect(blog.title).toBe("Blog");
    expect(experiences.title).toBe("Experiences");
    expect(contact.title).toBe("Contact");
    expect(contact.alternates?.canonical).not.toBe("/");
  });

  it("detail pages produce article metadata with ISO dates and generated OG images", async () => {
    const [articles, projects] = await Promise.all([
      getArticleSummaries(),
      getProjectSummaries(),
    ]);
    const article = articles[0];
    const project = projects[0];
    expect(article).toBeDefined();
    expect(project).toBeDefined();

    const [articleMeta, projectMeta] = await Promise.all([
      articleMetadata({ params: Promise.resolve({ slug: article.slug }) }),
      projectMetadata({ params: Promise.resolve({ slug: project.slug }) }),
    ]);

    assertCompleteMetadata(articleMeta, {
      path: `/blog/${article.slug}`,
      type: "article",
    });
    assertCompleteMetadata(projectMeta, {
      path: `/projects/${project.slug}`,
      type: "article",
    });

    const articleOg = articleMeta.openGraph as Record<string, unknown>;
    expect(articleOg.publishedTime).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
    );
    expect(articleOg.authors).toEqual(["Faiz Nurdiana"]);
    expect(
      (articleOg.images as Array<{ url: string }>)[0].url
    ).toBe(`/blog/${article.slug}/opengraph-image`);

    const projectOg = projectMeta.openGraph as Record<string, unknown>;
    expect(projectOg.publishedTime).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
    );
    expect(
      (projectOg.images as Array<{ url: string }>)[0].url
    ).toBe(`/projects/${project.slug}/opengraph-image`);
  });

  it("marks the internal component gallery noindex but followable", async () => {
    const metadata = await componentsMetadata();
    assertCompleteMetadata(metadata, { path: "/components", noIndex: true });
    expect(metadata.robots).toMatchObject({ index: false, follow: true });
  });

  it("marks missing detail routes noindex", async () => {
    const [articleMeta, projectMeta] = await Promise.all([
      articleMetadata({ params: Promise.resolve({ slug: "does-not-exist" }) }),
      projectMetadata({ params: Promise.resolve({ slug: "does-not-exist" }) }),
    ]);

    expect((articleMeta.robots as Record<string, unknown>).index).toBe(false);
    expect((projectMeta.robots as Record<string, unknown>).index).toBe(false);
  });
});
