import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PageHeader } from "@/components/layout/PageHeader";
import { BlogCard } from "@/components/blog/BlogCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ExperienceItem } from "@/components/experiences/ExperienceItem";
import { CollaboratingCTA } from "@/components/shared/CollaboratingCTA";
import { EducationSection } from "@/components/experiences/EducationSection";
import { AwardsSection } from "@/components/experiences/AwardsSection";
import { ContactCard } from "@/components/contact/ContactCard";
import { ProjectContent } from "@/components/project-details/ProjectContent";
import { ProjectSidebar } from "@/components/project-details/ProjectSidebar";
import { Hero } from "@/components/home/Hero";
import { Badge } from "@/components/ui/badge";
import type { ResumeData } from "@/lib/types";

vi.mock("@/components/resume/DownloadCVButton", () => ({
  DownloadCVButton: (props: { label?: string }) => <button type="button">{props.label}</button>,
}));
vi.mock("@/components/ui/MarkdownRenderer", () => ({
  MarkdownRenderer: (props: { content: string }) => <div>{props.content}</div>,
}));

const H1_SCALE = "text-xl md:text-2xl tracking-tight leading-tight text-foreground";
const H3_SCALE = "text-base tracking-tight leading-tight text-foreground";
const H3_LINK_SCALE = "text-base tracking-tight leading-tight text-link group-hover:underline underline-offset-4 transition-colors";
const LABEL_SCALE = "text-sm text-foreground";
const LEDE_SCALE = "text-base md:text-lg text-subtitle leading-relaxed";
const SUBTITLE_SCALE = "text-sm text-subtitle leading-relaxed";

describe("PageHeader", () => {
  it("renders the unified h1 rung", () => {
    render(<PageHeader title="Projects That I've Made" />);
    expect(screen.getByRole("heading", { level: 1, name: "Projects That I've Made" }).className).toBe(
      H1_SCALE
    );
  });

  it("renders the subtitle tone distinct from body content without a weight class", () => {
    render(<PageHeader title="Blog" subtitle="Some subtitle" />);
    const p = screen.getByText("Some subtitle");
    expect(p.className).toBe(`${SUBTITLE_SCALE} max-w-2xl`);
    expect(p.className).not.toContain("font-medium");
    expect(p.className).not.toContain("font-bold");
  });

  it("renders no paragraph when subtitle is absent or empty", () => {
    for (const subtitle of [undefined, ""]) {
      const { container } = render(<PageHeader title="T" subtitle={subtitle} />);
      expect(container.querySelector("p")).not.toBeInTheDocument();
    }
  });

  it("renders children below the heading block", () => {
    render(
      <PageHeader title="T">
        <div data-testid="filters">chips</div>
      </PageHeader>
    );
    expect(screen.getByTestId("filters")).toBeInTheDocument();
  });
});

describe("BlogCard", () => {
  const base = {
    date: "2026-01-01",
    tags: ["React"],
    title: "Post One",
    description: "First post",
    slug: "post-one",
  };

  it("renders the blue link h3 card-title rung with an arrow cue", () => {
    const { container } = render(<BlogCard {...base} />);
    const h2 = screen.getByRole("heading", { level: 2, name: "Post One" });
    expect(h2.className).toBe(H3_LINK_SCALE);
    expect(container.querySelector('[data-icon="ArrowRight"]')).toBeInTheDocument();
  });

  it("filters empty and whitespace-only tags", () => {
    const { container } = render(<BlogCard {...base} tags={["React", "", "   "]} />);
    expect(container.querySelectorAll("div.no-scrollbar > div")).toHaveLength(1);
  });

  it("renders no tag badges and a valid link when tags is empty", () => {
    const { container } = render(<BlogCard {...base} tags={[]} />);
    expect(container.querySelectorAll("div.no-scrollbar > div")).toHaveLength(0);
    const link = screen.getByRole("link", { name: /Post One/ });
    expect(link).toHaveAttribute("href", "/blog/post-one");
  });
});

describe("ProjectCard", () => {
  const base = {
    title: "Proj One",
    description: "First project",
    slug: "proj-one",
    technologies: ["Next.js"],
  };

  it("renders the blue link h3 card-title rung with an arrow cue", () => {
    const { container } = render(<ProjectCard {...base} />);
    const h3 = screen.getByRole("heading", { level: 3, name: "Proj One" });
    expect(h3.className).toBe(H3_LINK_SCALE);
    expect(container.querySelector('[data-icon="ArrowRight"]')).toBeInTheDocument();
  });

  it("renders a clean meta-tag chip without an image and filters whitespace techs", () => {
    const { container } = render(<ProjectCard {...base} technologies={["", "  ", "Next.js", "Go"]} />);
    expect(container.querySelector("img")).not.toBeInTheDocument();
    const chips = container.querySelectorAll("div.shrink-0 > div");
    expect(chips).toHaveLength(1);
    expect(chips[0].className).toContain("bg-chip/40 text-subtitle");
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.queryByText("Go")).not.toBeInTheDocument();
  });

  it("renders the media thumbnail and meta-tag chip with an image", () => {
    const { container } = render(<ProjectCard {...base} image="/cover.png" />);
    expect(container.querySelector("img")).toBeInTheDocument();
    const chip = screen.getByText("Next.js");
    expect(chip.className).toContain("bg-chip/40 text-subtitle");
  });

  it("renders no chips when technologies is empty", () => {
    const { container } = render(<ProjectCard {...base} technologies={[]} />);
    expect(container.querySelectorAll("div.flex.flex-row.shrink-0")).toHaveLength(0);
    expect(screen.getByRole("heading", { level: 3, name: "Proj One" })).toBeInTheDocument();
  });
});

describe("ExperienceItem", () => {
  const base = {
    role: "Backend Engineer",
    company: "Acme",
    period: "2024 — now",
    description: ["Shipped thing", "", "   "],
    tags: ["Go", ""],
  };

  it("renders the unified h3 rung on the role", () => {
    render(<ExperienceItem {...base} />);
    expect(screen.getByRole("heading", { level: 3, name: "Backend Engineer" }).className).toBe(
      H3_SCALE
    );
  });

  it("filters empty/whitespace description points and tags", () => {
    const { container } = render(<ExperienceItem {...base} />);
    expect(container.querySelectorAll("ul > li")).toHaveLength(1);
    expect(container.querySelectorAll("div.flex.flex-row.flex-wrap > div")).toHaveLength(1);
    expect(screen.getByText("Go")).toBeInTheDocument();
  });

  it("renders no bullets or badges for empty arrays", () => {
    const { container } = render(
      <ExperienceItem role="R" company="C" period="P" description={[]} tags={[]} />
    );
    expect(container.querySelectorAll("ul > li")).toHaveLength(0);
    expect(screen.getByRole("heading", { level: 3, name: "R" })).toBeInTheDocument();
  });
});

describe("CollaboratingCTA", () => {
  it("renders the unified h3 rung and the mocked CV button label", () => {
    render(<CollaboratingCTA />);
    const h3 = screen.getByRole("heading", { level: 3, name: "Interested in collaborating?" });
    expect(h3.className).toBe(H3_SCALE);
    expect(screen.getByRole("button", { name: "Download Resume" })).toBeInTheDocument();
    expect(screen.getByText("Get in Touch")).toBeInTheDocument();
  });

  it("honors custom props", () => {
    render(<CollaboratingCTA title="Hire me" description="Custom" secondaryActionLabel="Email" />);
    expect(screen.getByRole("heading", { level: 3, name: "Hire me" })).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.queryByText("Interested in collaborating?")).not.toBeInTheDocument();
  });
});

describe("EducationSection", () => {
  it("renders the label h4 rung and unified h3 rung", () => {
    render(
      <EducationSection
        data={[{ institution: "ITU", degree: "BSc", period: "2019", location: "Jakarta" }]}
      />
    );
    const h4 = screen.getByRole("heading", { level: 4, name: "Education" });
    expect(h4.className).toBe(LABEL_SCALE);
    const h3 = screen.getByRole("heading", { level: 3, name: "ITU" });
    expect(h3.className).toBe(H3_SCALE);
  });

  it("renders no entries for an empty data array", () => {
    render(<EducationSection data={[]} />);
    expect(screen.getByRole("heading", { level: 4, name: "Education" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });
});

describe("AwardsSection", () => {
  it("renders the label h4 rung and unified h3 rung", () => {
    render(
      <AwardsSection
        data={[{ title: "Winner", issuer: "Google", date: "2025", description: "Cloud comp" }]}
      />
    );
    const h4 = screen.getByRole("heading", { level: 4, name: "Awards & Recognitions" });
    expect(h4.className).toBe(LABEL_SCALE);
    expect(screen.getByRole("heading", { level: 3, name: "Winner" }).className).toBe(H3_SCALE);
  });

  it("renders no cards for an empty data array", () => {
    render(<AwardsSection data={[]} />);
    expect(screen.getByRole("heading", { level: 4, name: "Awards & Recognitions" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });
});

describe("ContactCard", () => {
  it("renders the blue link h3 rung and Nerd Font Icons for platform and external redirect", () => {
    const { container } = render(
      <ContactCard icon="Mail" title="Email" subtext="me@example.com" href="mailto:me@example.com" />
    );
    const h3 = screen.getByRole("heading", { level: 3, name: "Email" });
    expect(h3.className).toBe(H3_LINK_SCALE);
    const icon = container.querySelector('[data-icon="Mail"]');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass("font-nerd", "bg-tile", "w-12", "h-12");
    expect(container.querySelector('[data-icon="ExternalLink"]')).toBeInTheDocument();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "mailto:me@example.com");
    expect(link).toHaveAttribute("target", "_blank");
  });
});

describe("ProjectContent", () => {
  it("renders the label h4 rung without opacity-80", () => {
    render(<ProjectContent technologies={["Go", "", "  "]} content="# Body" />);
    const h4 = screen.getByRole("heading", { level: 4, name: "Technologies Leveraged" });
    expect(h4.className).toBe(LABEL_SCALE);
    expect(h4.className).not.toContain("opacity-80");
    expect(screen.getByText("# Body")).toBeInTheDocument();
  });

  it("filters empty/whitespace technologies using Badge chip='tech'", () => {
    const { container, rerender } = render(<ProjectContent technologies={["Go", "  "]} content="" />);
    const badges = container.querySelectorAll("section div.flex-wrap > div");
    expect(badges).toHaveLength(1);
    expect(badges[0].className).toContain("bg-accent");
    rerender(<ProjectContent technologies={[]} content="" />);
    expect(container.querySelectorAll("section div.flex-wrap > div")).toHaveLength(0);
  });
});

describe("ProjectSidebar", () => {
  it("renders the label h4 rung without opacity-80", () => {
    render(<ProjectSidebar />);
    const h4 = screen.getByRole("heading", { level: 4, name: "Core Actions" });
    expect(h4.className).toBe(LABEL_SCALE);
    expect(h4.className).not.toContain("opacity-80");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders one blue link per provided URL with ExternalLink icons", () => {
    const { container } = render(<ProjectSidebar liveUrl="https://x.dev" sourceUrl="https://github.com/x" />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "https://x.dev");
    expect(links[1]).toHaveAttribute("href", "https://github.com/x");
    expect(links[1].className).toContain("text-link");
    expect(container.querySelectorAll('[data-icon="ExternalLink"]')).toHaveLength(2);
  });
});

describe("Hero", () => {
  const base = {
    data: { title: "Hi There Folks", subtitle: "Backend engineer" },
    resumeData: {} as ResumeData,
    resumeLabel: "Download Resume",
    name: "Faiz",
    images: {},
  };

  it("keeps leading-display + md:text-7xl on every per-word h1 with tone-color alternation and no weight bump", () => {
    render(<Hero {...base} />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(3);
    h1s.forEach((h1) => {
      expect(h1.className).toContain("text-5xl md:text-7xl tracking-tight leading-display");
      expect(h1.className).not.toContain("leading-tight");
      expect(h1.className).not.toContain("font-semibold");
      expect(h1.className).not.toContain("font-medium");
    });
    expect(h1s[1].className).toContain("text-muted-foreground");
    expect(h1s[1].className).not.toContain("text-foreground");
    expect(h1s[0].className).toContain("text-foreground");
    expect(h1s[2].className).toContain("text-foreground");
  });

  it("renders the unified lede without a weight class", () => {
    render(<Hero {...base} />);
    const lede = screen.getByText("Backend engineer");
    expect(lede.className).toBe(`${LEDE_SCALE} max-w-xl`);
    expect(lede.className).not.toContain("font-");
  });

  it("renders a single foreground h1 without bold weights for a one-word title", () => {
    render(<Hero {...base} data={{ title: "Hi", subtitle: "S" }} />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].className).toContain("text-foreground");
    expect(h1s[0].className).not.toContain("font-semibold");
  });
});

describe("Badge chip-axis semantics", () => {
  const CHIPS = [
    "overlay",
    "overlay-sm",
    "stack-lg",
    "meta-tag",
    "tag",
    "tag-sm",
    "experience",
    "tech",
    "filter-active",
    "filter-inactive",
  ] as const;

  it("renders the 10-chip contract set with the merge contract intact", () => {
    for (const chip of CHIPS) {
      const { container } = render(
        <Badge variant="secondary" chip={chip}>
          {chip}
        </Badge>
      );
      const cls = container.firstElementChild!.className;
      expect(cls).toContain("focus:ring-ring");
      if (chip === "filter-inactive") {
        expect(cls).toContain("hover:bg-chip");
        expect(cls).not.toContain("hover:bg-secondary/20");
      } else {
        expect(cls).toContain("hover:bg-secondary/20");
      }
    }
  });

  it("an unknown chip key degrades to the plain secondary variant", () => {
    const { container } = render(
      <Badge variant="secondary" chip={"nonexistent" as never}>
        x
      </Badge>
    );
    expect(container.firstElementChild!.className).toContain("bg-secondary/10 text-secondary");
    expect(container.firstElementChild!.className).not.toContain("bg-primary");
  });
});
