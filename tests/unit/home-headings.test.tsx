import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutMe } from "@/components/home/AboutMe";
import { TechStack } from "@/components/home/TechStack";
import { Projects } from "@/components/home/Projects";
import type { Project } from "@/lib/types";

const LABEL = "text-sm text-foreground";
const BODY = "text-sm text-muted-foreground leading-relaxed";

const techData = {
  title: "Core Tech Stack",
  subtitle: "What I work with",
  skills: { hard: ["Go", "", "   ", "Docker"], soft: [], tools: [] },
  expertise: [
    { title: "Backend", icon: "Layers" },
    { title: "Mystery", icon: "NotARealIcon" },
  ],
};

const projectFixtures: Project[] = [
  {
    title: "Proj One",
    description: "First",
    slug: "proj-one",
    technologies: ["Go"],
    body: "body",
  },
  {
    title: "Proj Two",
    description: "Second",
    slug: "proj-two",
    technologies: ["Docker"],
    body: "body",
  },
  {
    title: "Proj Three",
    description: "Third",
    slug: "proj-three",
    technologies: ["K8s"],
    body: "body",
  },
  {
    title: "Proj Four",
    description: "Fourth",
    slug: "proj-four",
    technologies: ["Terraform"],
    body: "body",
  },
];

describe("AboutMe", () => {
  it("renders the compact label h2 and body summary paragraph", () => {
    const { container } = render(<AboutMe summary="Hello" />);
    const h2 = screen.getByRole("heading", { level: 2, name: "About" });
    expect(h2.className).toBe(LABEL);
    const summary = container.querySelector("p.whitespace-pre-line")!;
    expect(summary.className).toBe(`${BODY} max-w-2xl whitespace-pre-line`);
  });

  it("renders zero Nerd Font icons — heading icon fully removed", () => {
    const { container } = render(<AboutMe summary="Hello" />);
    expect(container.querySelectorAll("[data-icon]")).toHaveLength(0);
  });

  it("renders an empty summary without crashing", () => {
    const { container } = render(<AboutMe summary="" />);
    expect(screen.getByRole("heading", { level: 2, name: "About" })).toBeInTheDocument();
    expect(container.querySelector("p.whitespace-pre-line")).toBeInTheDocument();
  });
});

describe("TechStack", () => {
  it("renders the compact label h2 via Text primitive", () => {
    render(<TechStack data={techData} />);
    const h2 = screen.getByRole("heading", { level: 2, name: "Core Tech Stack" });
    expect(h2.className).toBe(LABEL);
  });

  it("keeps the heading block icon-free while expertise tiles render Nerd Font icons", () => {
    const { container } = render(<TechStack data={techData} />);
    const icons = container.querySelectorAll("[data-icon]");
    expect(icons).toHaveLength(2);
    expect(icons[0]).toHaveAttribute("data-icon", "Layers");
    expect(icons[1]).toHaveAttribute("data-icon", "Layers");
  });

  it("labels expertise tiles with the unified label rung", () => {
    const { container } = render(<TechStack data={techData} />);
    const labels = container.querySelectorAll("h3");
    expect(labels).toHaveLength(2);
    for (const label of labels) {
      expect(label.className).toBe(LABEL);
    }
  });

  it("filters empty and whitespace-only skills and renders the compact tag chip token names", () => {
    const { container } = render(<TechStack data={techData} />);
    const badges = container.querySelectorAll("div.flex.flex-row.flex-wrap.gap-1\\.5 > div");
    expect(badges).toHaveLength(2);
    expect(screen.getByText("Go")).toBeInTheDocument();
    expect(screen.getByText("Docker")).toBeInTheDocument();
    for (const badge of badges) {
      expect(badge.className).toContain("bg-chip/40 text-subtitle");
      expect(badge.className).not.toContain("hover:bg-secondary/20");
    }
  });

  it("renders zero badges or expertise containers when arrays are empty", () => {
    const { container } = render(
      <TechStack
        data={{
          title: "T",
          subtitle: "S",
          skills: { hard: ["", "   "], soft: [], tools: [] },
          expertise: [],
        }}
      />
    );
    expect(container.querySelectorAll("div.flex.flex-row.flex-wrap > div")).toHaveLength(0);
    expect(container.querySelectorAll("div.grid")).toHaveLength(0);
    expect(container.querySelectorAll("[data-icon]")).toHaveLength(0);
  });
});

describe("Projects", () => {
  it("renders the matching label h2 cleanly without a forced filler subtitle", () => {
    const { container } = render(<Projects projects={projectFixtures} />);
    const h2 = screen.getByRole("heading", { level: 2, name: "Featured Projects" });
    expect(h2.className).toBe(LABEL);
    expect(container.querySelector("div.max-w-xl > p")).toBeNull();
    expect(container.querySelector("div.max-w-xl")!.querySelectorAll("[data-icon]")).toHaveLength(0);
  });

  it("renders at most 3 ProjectCards", () => {
    const { container } = render(<Projects projects={projectFixtures} />);
    const cards = container.querySelectorAll("h3");
    expect(cards).toHaveLength(3);
    expect(screen.getByRole("heading", { level: 3, name: "Proj One" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Proj Three" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "Proj Four" })).not.toBeInTheDocument();
  });

  it("renders no cards when the list is empty", () => {
    const { container } = render(<Projects projects={[]} />);
    expect(container.querySelectorAll("h3")).toHaveLength(0);
    expect(
      screen.getByRole("heading", { level: 2, name: "Featured Projects" })
    ).toBeInTheDocument();
  });

  it("honors custom title/subtitle props", () => {
    render(<Projects projects={[]} title="Work" subtitle="Custom lede" />);
    expect(screen.getByRole("heading", { level: 2, name: "Work" })).toBeInTheDocument();
    expect(screen.getByText("Custom lede")).toBeInTheDocument();
  });
});
