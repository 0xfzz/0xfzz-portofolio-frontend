import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import manifest from "@/app/manifest";
import { GET as rssGet } from "@/app/rss.xml/route";
import { GET as llmsGet } from "@/app/llms.txt/route";

function isIsoDate(value: unknown): boolean {
  if (typeof value !== "string") return false;
  return (
    !Number.isNaN(Date.parse(value)) &&
    new Date(value).toISOString() === value
  );
}

describe("sitemap", () => {
  it("contains only indexable routes with valid ISO lastModified values", async () => {
    const routes = await sitemap();
    const urls = routes.map((route) => route.url);

    expect(urls).toContain("https://www.0xfzz.my.id");
    expect(urls).toContain("https://www.0xfzz.my.id/projects");
    expect(urls).toContain("https://www.0xfzz.my.id/blog");
    expect(urls).not.toContain("https://www.0xfzz.my.id/components");

    for (const route of routes) {
      expect(route.lastModified).toBeDefined();
      expect(isIsoDate(route.lastModified)).toBe(true);
    }
  });

  it("uses content dates instead of build-time dates", async () => {
    const routes = await sitemap();
    const project = routes.find((route) =>
      route.url.endsWith("/projects/git-based-portfolio-system")
    );
    const article = routes.find((route) =>
      route.url.endsWith("/blog/introduction-and-upcoming-projects")
    );

    expect(project?.lastModified).toBe("2026-04-01T00:00:00.000Z");
    expect(article?.lastModified).toBe("2026-04-21T00:00:00.000Z");
  });
});

describe("robots", () => {
  it("allows crawling, removes /private, and advertises sitemap and host", () => {
    const result = robots();
    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(result.sitemap).toBe("https://www.0xfzz.my.id/sitemap.xml");
    expect(result.host).toBe("https://www.0xfzz.my.id");
  });
});

describe("manifest", () => {
  it("generates a complete manifest from site config", async () => {
    const result = await manifest();
    expect(result.name).toBeTruthy();
    expect(result.short_name).toBe("0xfzz");
    expect(result.description).toBeTruthy();
    expect(result.start_url).toBe("/");
    expect(result.theme_color).toBe("#09090b");
    expect(result.background_color).toBe("#09090b");
    expect(result.icons?.length).toBeGreaterThanOrEqual(2);
  });
});

describe("RSS and llms.txt routes", () => {
  it("serves a valid RSS feed built from blog content", async () => {
    const response = await rssGet();
    expect(response.headers.get("content-type")).toContain(
      "application/rss+xml"
    );
    const xml = await response.text();
    expect(xml).toContain("<rss version=\"2.0\"");
    expect(xml).toContain("Introduction and Upcoming Projects");
    expect(xml).toContain(
      "https://www.0xfzz.my.id/blog/introduction-and-upcoming-projects"
    );
  });

  it("serves llms.txt with canonical identity links from contact.json", async () => {
    const response = await llmsGet();
    expect(response.headers.get("content-type")).toContain("text/plain");
    const text = await response.text();
    expect(text).toContain("# Faiz Nurdiana");
    expect(text).toContain("https://github.com/0xfzz");
    expect(text).toContain(
      "https://www.linkedin.com/in/faiz-nurdiana-b02965231/"
    );
    expect(text).toContain("mailto:faiz@0xfzz.my.id");
    expect(text).toContain("/projects/git-based-portfolio-system");
    expect(text).toContain("/blog/introduction-and-upcoming-projects");
  });
});
