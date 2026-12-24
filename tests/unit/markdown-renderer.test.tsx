import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";

describe("MarkdownRenderer SEO semantics", () => {
  it("shifts markdown headings down so the page keeps a single h1", () => {
    const { container } = render(
      <MarkdownRenderer content={"# Main Section\n\n## Subsection\n\n### Detail"} />
    );

    expect(container.querySelector("h1")).toBeNull();
    const h2 = screen.getByRole("heading", { level: 2, name: "Main Section" });
    const h3 = screen.getByRole("heading", { level: 3, name: "Subsection" });
    const h4 = screen.getByRole("heading", { level: 4, name: "Detail" });
    expect(h2).toHaveAttribute("id", "main-section");
    expect(h3).toHaveAttribute("id", "subsection");
    expect(h4).toHaveAttribute("id", "detail");
  });

  it("adds lazy loading and async decoding to markdown images", () => {
    const { container } = render(
      <MarkdownRenderer content={"![Diagram](/diagram.png)"} />
    );
    const image = container.querySelector("img");
    expect(image).not.toBeNull();
    expect(image).toHaveAttribute("alt", "Diagram");
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("decoding", "async");
  });
});
