import { describe, expect, it } from "vitest";
import {
  getBreadcrumbSchema,
  getBlogPostingSchema,
  getCollectionPageSchema,
  getPersonSchema,
  getProfilePageSchema,
  getProjectSchema,
  getWebsiteSchema,
} from "@/lib/seo/schema";
import { getArticleSummaries, getProjectSummaries } from "@/lib/content";
import { serializeJsonLd } from "@/components/seo/JsonLd";

describe("schema builders", () => {
  it("builds a Person schema from content with canonical socials", async () => {
    const person = await getPersonSchema();
    expect(person["@type"]).toBe("Person");
    expect(person["@id"]).toBe("https://www.0xfzz.my.id/#person");
    expect(person.alternateName).toBe("0xfzz");
    expect(person.sameAs).toContain("https://github.com/0xfzz");
    expect(person.sameAs).toContain(
      "https://www.linkedin.com/in/faiz-nurdiana-b02965231/"
    );
    expect(person.sameAs).not.toContain(
      "https://linkedin.com/in/faiz-nurdiana"
    );
    expect(Array.isArray(person.knowsAbout)).toBe(true);
    expect(Array.isArray(person.alumniOf)).toBe(true);
  });

  it("builds WebSite and ProfilePage schemas referencing the person", async () => {
    const [website, profile] = await Promise.all([
      getWebsiteSchema(),
      getProfilePageSchema(),
    ]);
    expect(website["@id"]).toBe("https://www.0xfzz.my.id/#website");
    expect(website.publisher).toEqual({
      "@id": "https://www.0xfzz.my.id/#person",
    });
    expect(profile["@type"]).toBe("ProfilePage");
    expect(profile.mainEntity).toEqual({
      "@id": "https://www.0xfzz.my.id/#person",
    });
  });

  it("builds a BlogPosting schema with required fields and ISO dates", async () => {
    const articles = await getArticleSummaries();
    const article = await import("@/lib/content").then((content) =>
      content.getArticleBySlug(articles[0].slug)
    );
    expect(article).not.toBeNull();
    const schema = await getBlogPostingSchema(article!);
    expect(schema["@type"]).toBe("BlogPosting");
    expect(schema.headline).toBe(article!.title);
    expect(schema.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(schema.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(schema.author).toMatchObject({
      "@id": "https://www.0xfzz.my.id/#person",
      name: "Faiz Nurdiana",
    });
    expect(schema.mainEntityOfPage).toEqual({
      "@type": "WebPage",
      "@id": `https://www.0xfzz.my.id/blog/${article!.slug}`,
    });
  });

  it("builds a SoftwareSourceCode schema when a project has a repository", async () => {
    const summaries = await getProjectSummaries();
    const project = await import("@/lib/content").then((content) =>
      content.getProjectBySlug(summaries[0].slug)
    );
    expect(project).not.toBeNull();
    const schema = await getProjectSchema(project!);
    expect(schema["@type"]).toBe("SoftwareSourceCode");
    expect(schema.name).toBe(project!.title);
    expect(schema.codeRepository).toBe(project!.sourceUrl);
    expect(schema.url).toBe(
      project!.liveUrl ||
        `https://www.0xfzz.my.id/projects/${project!.slug}`
    );
    expect(schema.author).toMatchObject({
      "@id": "https://www.0xfzz.my.id/#person",
    });
  });

  it("builds a CreativeWork schema when a project has no repository", async () => {
    const schema = await getProjectSchema({
      title: "Demo",
      description: "Demo project",
      slug: "demo",
      technologies: ["Go"],
      dateISO: "2026-01-01T00:00:00.000Z",
      body: "",
    });
    expect(schema["@type"]).toBe("CreativeWork");
    expect(schema.datePublished).toBe("2026-01-01T00:00:00.000Z");
  });

  it("builds BreadcrumbList and CollectionPage schemas", () => {
    const breadcrumb = getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: "Post", path: "/blog/post" },
    ]);
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
    expect(
      (breadcrumb.itemListElement as Array<Record<string, unknown>>).map(
        (item) => item.position
      )
    ).toEqual([1, 2, 3]);

    const collection = getCollectionPageSchema({
      name: "Blog",
      description: "Articles",
      path: "/blog",
      items: [{ name: "Post", path: "/blog/post" }],
    });
    expect(collection["@type"]).toBe("CollectionPage");
    expect(collection.mainEntity).toMatchObject({ "@type": "ItemList" });
  });
});

describe("JSON-LD rendering safety", () => {
  it("escapes script-closing characters", () => {
    const serialized = serializeJsonLd({
      headline: "</script><script>alert(1)</script>",
    });
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
  });
});
