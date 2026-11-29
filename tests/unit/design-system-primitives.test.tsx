import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Icon, ICON_MAP, ICON_NAMES } from "@/components/ui/icon";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/typography";
import { Container, Grid, Section, Stack } from "@/components/ui/layout";
import ComponentsGalleryPage from "@/app/components/page";

vi.mock("@/components/resume/DownloadCVButton", () => ({
  DownloadCVButton: (props: { label?: string }) => <button type="button">{props.label}</button>,
}));

describe("Nerd Font Icon primitive", () => {
  it("renders every ICON_MAP entry with font-nerd and non-empty Unicode glyph", () => {
    for (const name of ICON_NAMES) {
      const { container } = render(<Icon name={name} />);
      const el = container.firstElementChild!;
      expect(el).toHaveAttribute("aria-hidden", "true");
      expect(el).toHaveAttribute("data-icon", name);
      expect(el.className).toContain("font-nerd");
      expect(el.textContent).toBe(ICON_MAP[name]);
    }
  });

  it("falls back cleanly when an unknown icon name is passed", () => {
    const { container } = render(<Icon name="UnknownIconKey" fallback="Layers" />);
    const el = container.firstElementChild!;
    expect(el).toHaveAttribute("data-icon", "Layers");
    expect(el.textContent).toBe(ICON_MAP.Layers);
  });

  it("supports the tile frame variant", () => {
    const { container } = render(<Icon name="Github" frame="tile" size="xl" />);
    expect(container.firstElementChild!.className).toContain("bg-tile rounded-xl");
  });
});

describe("Unified layout and surface primitives", () => {
  it("Card supports variants, padding, and asChild polymorphism", () => {
    const { container } = render(
      <Card asChild variant="callout" padding="lg">
        <section>Callout</section>
      </Card>
    );
    const el = container.firstElementChild!;
    expect(el.tagName).toBe("SECTION");
    expect(el.className).toContain("bg-muted rounded-2xl");
    expect(el.className).toContain("p-5 md:p-6");
  });

  it("Text renders requested semantic elements with unified scale classes", () => {
    render(<Text as="h2" variant="h2">Heading</Text>);
    const h2 = screen.getByRole("heading", { level: 2, name: "Heading" });
    expect(h2.className).toContain("text-lg md:text-xl");
  });

  it("Container, Section, Stack, and Grid compose spacing tokens", () => {
    const { container } = render(
      <Section rhythm="section" border="top">
        <Container>
          <Stack gap="lg">
            <Grid cols="3" gap="md">
              <div>Item</div>
            </Grid>
          </Stack>
        </Container>
      </Section>
    );
    expect(container.querySelector("section")!.className).toContain("py-6 md:py-8 border-t");
    expect(container.querySelector("div.container")!.className).toContain("px-4 md:px-8 max-w-5xl");
    expect(container.querySelector("div.flex")!.className).toContain("gap-6");
    expect(container.querySelector("div.grid")!.className).toContain("grid-cols-1 md:grid-cols-3 gap-6");
  });
});

describe("Component Gallery route (/components)", () => {
  it("renders all primitive and composed showcase sections without crashing", () => {
    const { container } = render(<ComponentsGalleryPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Component Gallery" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Typography" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Nerd Font Icons" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Buttons" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Badges & Chips" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Cards & Surfaces" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Skeletons" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Composed Components" })).toBeInTheDocument();
    // Every ICON_MAP glyph is showcased in the gallery icon grid
    expect(container.querySelectorAll("[data-icon]").length).toBeGreaterThanOrEqual(ICON_NAMES.length);
  });
});
