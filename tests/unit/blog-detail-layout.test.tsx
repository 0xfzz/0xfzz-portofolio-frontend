import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlogDetailHeader } from "@/components/blog/BlogDetailHeader";

const HEADER_BASE = {
  tags: ["Next.js", "Go"],
  date: "Jul 4, 2026",
  title: "First blog content",
};

describe("BlogDetailHeader (blog article layout contract)", () => {
  it("keeps a flat root grouping with Stack spacing and no nested width/padding constraint", () => {
    const { container } = render(<BlogDetailHeader {...HEADER_BASE} />);
    const root = container.firstElementChild!;
    expect(root.className).toContain("gap-4");
    expect(root.className).toContain("mb-6");
    expect(root.className).not.toContain("max-w-4xl");
    expect(root.className).not.toContain("px-4");
  });

  it("keeps the back-link to /blog with a leading Nerd Font ArrowLeft icon", () => {
    const { container } = render(<BlogDetailHeader {...HEADER_BASE} />);
    const link = screen.getByRole("link", { name: /Back to Blog/ });
    expect(link).toHaveAttribute("href", "/blog");
    const caret = link.querySelector('[data-icon="ArrowLeft"]');
    expect(caret).not.toBeNull();
    expect(caret).toHaveClass("font-nerd", "w-4", "h-4");
    expect(container.textContent).toContain("Back to Blog");
  });

  it("renders a wrapping meta row with clean text date (no decorative calendar icon)", () => {
    const { container } = render(<BlogDetailHeader {...HEADER_BASE} />);
    const dateText = screen.getByText("Jul 4, 2026");
    expect(dateText.tagName).toBe("SPAN");
    expect(dateText.className).toContain("text-xs text-muted-foreground whitespace-nowrap");
    expect(dateText.querySelector("[data-icon]")).toBeNull();

    const metaRow = dateText.parentElement!;
    expect(metaRow.className).toContain("flex-wrap");
    expect(metaRow.className).toContain("gap-x-4");
    expect(metaRow.className).toContain("gap-y-2");

    const root = container.firstElementChild!;
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(root.children[0].tagName).toBe("A");
    expect(root.children[1]).toBe(h1);
    expect(root.children[2]).toBe(metaRow);
  });

  it("pins the unified h1 scale (text-xl md:text-2xl) with text-balance and no weight bump", () => {
    render(<BlogDetailHeader {...HEADER_BASE} />);
    const h1 = screen.getByRole("heading", { level: 1, name: "First blog content" });
    expect(h1.className).toBe(
      "text-xl md:text-2xl tracking-tight leading-tight text-foreground text-balance"
    );
  });

  it("renders the 21/9 Card media frame directly under the root when image is set", () => {
    const { container } = render(<BlogDetailHeader {...HEADER_BASE} image="/cover.png" />);
    const root = container.firstElementChild!;
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute("src", "/cover.png");
    expect(img).toHaveAttribute("alt", "First blog content");
    const frame = img!.parentElement!;
    expect(frame.className).toBe(
      "relative aspect-21/9 rounded-2xl overflow-hidden border border-border-subtle p-0"
    );
    expect(frame.parentElement).toBe(root);
    expect(root.lastElementChild).toBe(frame);
  });

  it("renders no image block when image is absent", () => {
    const { container } = render(<BlogDetailHeader {...HEADER_BASE} image={undefined} />);
    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(container.querySelector("div[class*='aspect-21/9']")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "First blog content" })).toBeInTheDocument();
  });

  it("filters empty and whitespace-only tags and renders no badges for an empty array", () => {
    const { container, rerender } = render(
      <BlogDetailHeader {...HEADER_BASE} tags={["Next.js", "", "   "]} />
    );
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    const badges = Array.from(container.querySelectorAll("div")).filter((d) =>
      d.className.includes("bg-chip/40")
    );
    expect(badges).toHaveLength(1);
    expect(badges[0].className).toContain("text-xs rounded-md");

    rerender(<BlogDetailHeader {...HEADER_BASE} tags={[]} />);
    expect(container.querySelectorAll("div[class*='bg-chip/40']")).toHaveLength(0);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("survives rerender with new date/title", () => {
    const { rerender } = render(<BlogDetailHeader {...HEADER_BASE} />);
    rerender(
      <BlogDetailHeader tags={["Go"]} date="Aug 20, 2026" title="Second post" />
    );
    expect(screen.queryByText("Jul 4, 2026")).not.toBeInTheDocument();
    expect(screen.getByText("Aug 20, 2026")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Second post" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "First blog content" })).not.toBeInTheDocument();
  });
});
