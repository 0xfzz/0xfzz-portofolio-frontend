import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon, ICON_MAP, ICON_NAMES } from "@/components/ui/icon";
import { Grid, Section, Stack } from "@/components/ui/layout";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/typography";
import { BlogCard } from "@/components/blog/BlogCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCard } from "@/components/contact/ContactCard";
import { ExperienceItem } from "@/components/experiences/ExperienceItem";
import { CollaboratingCTA } from "@/components/shared/CollaboratingCTA";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Component Gallery",
    description:
      "Living design system gallery showcasing unified primitives, Nerd Font icons, cohesive type scale, and composed portfolio components.",
    path: "/components",
    noIndex: true,
    follow: true,
  });
}

const TEXT_RUNGS = [
  { name: "display", label: "Display (Hero)", sample: "Hiii, I'm Faiz" },
  { name: "h1", label: "H1 (Page Title)", sample: "Projects & Insights" },
  { name: "h2", label: "H2 (Section Heading)", sample: "Featured Projects" },
  { name: "h3", label: "H3 (Card Title)", sample: "Backend Engineer" },
  { name: "label", label: "Label", sample: "Core Actions" },
  { name: "lede", label: "Lede (Hero Subtitle)", sample: "Backend Developer & Cybersecurity Enthusiast focused on modularity." },
  { name: "subtitle", label: "Subtitle (Page / Section)", sample: "A curated selection of technical challenges and functional applications." },
  { name: "body", label: "Body (Cards & Lists)", sample: "Consistent 14px body copy across every card, timeline entry, and callout." },
  { name: "meta", label: "Meta / Caption", sample: "2024 — Present · Remote" },
  { name: "meta-accent", label: "Meta Accent", sample: "Winner · 2025" },
  { name: "mono", label: "Monospace", sample: "0xfzz | Faiz Nurdiana" },
] as const;

const BUTTON_VARIANTS = [
  "default",
  "ink",
  "secondary",
  "outline",
  "outline-link",
  "accent",
  "ghost",
  "destructive",
  "link",
  "back",
  "back-bold",
  "inline-action",
  "nav",
  "nav-active",
  "icon-link",
] as const;

const BUTTON_SIZES = ["sm", "default", "lg", "action", "action-lg"] as const;

const BADGE_VARIANTS = ["default", "secondary", "neutral", "destructive", "outline"] as const;

const BADGE_CHIPS = [
  "filter-active",
  "filter-inactive",
  "stack-lg",
  "overlay",
  "tag",
  "meta-tag",
  "experience",
  "tech",
] as const;

const CARD_VARIANTS = [
  { variant: "default", padding: "md", label: "Default (bg-surface, p-5)" },
  { variant: "interactive", padding: "md", label: "Interactive (hover bg-muted)" },
  { variant: "subtle", padding: "md", label: "Subtle (bg-muted, p-5)" },
  { variant: "tile", padding: "sm", label: "Tile (centered, p-4)" },
  { variant: "outline", padding: "lg", label: "Outline (p-5 md:p-6)" },
  { variant: "default", padding: "sm", label: "Media Card (p-4)" },
] as const;

const SKELETON_VARIANTS = [
  "default",
  "card",
  "avatar",
  "badge",
  "hero",
  "tile",
  "circle",
] as const;

const ICON_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

const GALLERY_ANCHORS = [
  { href: "#typography", label: "Typography" },
  { href: "#icons", label: "Nerd Font Icons" },
  { href: "#buttons", label: "Buttons" },
  { href: "#badges", label: "Badges" },
  { href: "#cards", label: "Cards" },
  { href: "#skeletons", label: "Skeletons" },
  { href: "#composed", label: "Composed" },
];

export default function ComponentsGalleryPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Component Gallery"
        subtitle="Single-source UI primitives, Nerd Font glyphs, unified type scale, and composed portfolio blocks enforced by @shadcn/lint."
      >
        <Stack direction="wrap" gap="sm">
          {GALLERY_ANCHORS.map((anchor) => (
            <Button key={anchor.href} asChild variant="outline-link" size="sm">
              <Link href={anchor.href}>{anchor.label}</Link>
            </Button>
          ))}
        </Stack>
      </PageHeader>

      <Section id="typography" rhythm="section" border="top">
          <Stack gap="md">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Typography
              </Text>
              <Text variant="body">
                Cohesive Inter + Fira Code type scale across 1 Text primitive.
              </Text>
            </Stack>
            <Stack gap="sm-md">
              {TEXT_RUNGS.map((rung) => (
                <Card key={rung.name} variant="subtle" padding="sm">
                  <Stack gap="xs">
                    <Stack direction="row" justify="between" align="center" gap="md">
                      <Badge variant="neutral" chip="meta-tag">
                        {rung.name}
                      </Badge>
                      <Text as="span" variant="mono-xs">
                        {rung.label}
                      </Text>
                    </Stack>
                    <Text variant={rung.name}>
                      {rung.sample}
                    </Text>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Stack>
        </Section>

        {/* Nerd Font Icons */}
        <Section id="icons" rhythm="section" border="top">
          <Stack gap="md">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Nerd Font Icons
              </Text>
              <Text variant="body">
                Self-hosted Symbols Nerd Font glyphs via 1 Icon primitive across all sizes and frames.
              </Text>
            </Stack>

            <Card variant="default" padding="sm">
              <Stack gap="sm-md">
                <Text as="h4" variant="label">
                  Sizes &amp; Tile Frame
                </Text>
                <Stack direction="wrap" align="center" gap="lg">
                  {ICON_SIZES.map((size) => (
                    <Stack key={size} align="center" gap="xs">
                      <Icon name="Terminal" size={size} tone="default" />
                      <Text as="span" variant="mono-xs">
                        {size}
                      </Text>
                    </Stack>
                  ))}
                  <Stack align="center" gap="xs" className="group">
                    <Icon name="Github" size="xl" frame="tile" />
                    <Text as="span" variant="mono-xs">
                      frame=&quot;tile&quot;
                    </Text>
                  </Stack>
                </Stack>
              </Stack>
            </Card>

            <Grid cols="expertise" gap="sm">
              {ICON_NAMES.map((name) => {
                const code = ICON_MAP[name].codePointAt(0)?.toString(16);
                return (
                  <Card key={name} variant="tile" padding="sm">
                    <Stack align="center" gap="xs">
                      <Icon name={name} size="xl" tone="dim" />
                      <Text as="h3" variant="label">
                        {name}
                      </Text>
                      <Text as="span" variant="mono-xs">
                        U+{code}
                      </Text>
                    </Stack>
                  </Card>
                );
              })}
            </Grid>
          </Stack>
        </Section>

        {/* Buttons */}
        <Section id="buttons" rhythm="section" border="top">
          <Stack gap="md">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Buttons
              </Text>
              <Text variant="body">
                Unified action and navigation link variants on 1 Button primitive.
              </Text>
            </Stack>

            <Card variant="default" padding="md">
              <Stack gap="md">
                <Stack gap="sm">
                  <Text as="h4" variant="label">
                    Variants
                  </Text>
                  <Stack direction="wrap" align="center" gap="sm-md">
                    {BUTTON_VARIANTS.map((variant) => (
                      <Button
                        key={variant}
                        variant={variant}
                        size={
                          variant === "back" ||
                          variant === "back-bold" ||
                          variant === "inline-action"
                            ? "inline"
                            : variant === "nav" || variant === "nav-active"
                              ? "nav"
                              : "default"
                        }
                      >
                        {variant}
                      </Button>
                    ))}
                  </Stack>
                </Stack>

                <Stack gap="sm" padding="top-md" border="top">
                  <Text as="h4" variant="label">
                    Sizes
                  </Text>
                  <Stack direction="wrap" align="center" gap="sm-md">
                    {BUTTON_SIZES.map((size) => (
                      <Button key={size} variant="default" size={size}>
                        size=&quot;{size}&quot;
                      </Button>
                    ))}
                    <Button variant="outline" size="icon" aria-label="Menu">
                      <Icon name="Menu" size="md" />
                    </Button>
                    <ThemeToggle />
                  </Stack>
                </Stack>
              </Stack>
            </Card>
          </Stack>
        </Section>

        {/* Badges */}
        <Section id="badges" rhythm="section" border="top">
          <Stack gap="md">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Badges &amp; Chips
              </Text>
              <Text variant="body">
                Consistent 12px/14px badge scale and unified rounded-md chips.
              </Text>
            </Stack>

            <Card variant="default" padding="md">
              <Stack gap="md">
                <Stack gap="sm">
                  <Text as="h4" variant="label">
                    Base Variants
                  </Text>
                  <Stack direction="wrap" align="center" gap="sm">
                    {BADGE_VARIANTS.map((variant) => (
                      <Badge key={variant} variant={variant}>
                        {variant}
                      </Badge>
                    ))}
                  </Stack>
                </Stack>

                <Stack gap="sm" padding="top-md" border="top">
                  <Text as="h4" variant="label">
                    Chip Variants
                  </Text>
                  <Stack direction="wrap" align="center" gap="sm">
                    {BADGE_CHIPS.map((chip) => (
                      <Badge key={chip} variant="neutral" chip={chip}>
                        {chip}
                      </Badge>
                    ))}
                  </Stack>
                </Stack>
              </Stack>
            </Card>
          </Stack>
        </Section>

        {/* Cards */}
        <Section id="cards" rhythm="section" border="top">
          <Stack gap="md">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Cards &amp; Surfaces
              </Text>
              <Text variant="body">
                1 Card primitive with unified rounded-2xl geometry and white/muted surfaces.
              </Text>
            </Stack>

            <Grid cols="3" gap="md">
              {CARD_VARIANTS.map((item) => (
                <Card
                  key={item.label}
                  variant={item.variant}
                  padding={item.padding}
                  interactive="group"
                >
                  <Stack gap="sm">
                    <Text as="h3" variant="h3">
                      {item.label}
                    </Text>
                    <Text variant="body">
                      Surface variant=&quot;{item.variant}&quot; with padding=&quot;{item.padding}&quot;.
                    </Text>
                  </Stack>
                </Card>
              ))}
            </Grid>
          </Stack>
        </Section>

        {/* Skeletons */}
        <Section id="skeletons" rhythm="section" border="top">
          <Stack gap="md">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Skeletons
              </Text>
              <Text variant="body">
                Loading placeholders sharing surface radii and sizes.
              </Text>
            </Stack>

            <Grid cols="3" gap="md">
              {SKELETON_VARIANTS.map((variant) => (
                <Card key={variant} variant="subtle" padding="sm">
                  <Stack gap="sm">
                    <Text as="h4" variant="label">
                      variant=&quot;{variant}&quot;
                    </Text>
                    <Skeleton variant={variant} className="h-12 w-full" />
                  </Stack>
                </Card>
              ))}
            </Grid>
          </Stack>
        </Section>

        {/* Composed Components */}
        <Section id="composed" rhythm="section" border="top">
          <Stack gap="lg">
            <Stack gap="xs">
              <Text as="h2" variant="h2">
                Composed Components
              </Text>
              <Text variant="body">
                Domain blocks assembled exclusively from the primitives above.
              </Text>
            </Stack>

            <Stack gap="md">
              <ProjectCard
                title="Git-Based Portfolio"
                description="Modular Next.js portfolio powered by Git submodules, strict design tokens, and Nerd Font icons."
                slug="git-based-portfolio-system"
                technologies={["TypeScript", "Next.js"]}
              />
              <BlogCard
                date="Nov 29, 2026"
                tags={["Architecture", "Design System"]}
                title="Unifying Primitives with @shadcn/lint"
                description="Enforcing spacing, typography, and component reuse statically at lint time."
                slug="unifying-primitives"
              />
            </Stack>

            <Stack gap="sm-md">
              <ContactCard
                icon="Github"
                title="GitHub"
                subtext="View Repositories"
                href="https://github.com/0xfzz"
              />
              <ContactCard
                icon="Linkedin"
                title="LinkedIn"
                subtext="Professional Network"
                href="https://www.linkedin.com/in/faiz-nurdiana-b02965231/"
              />
              <ContactCard
                icon="Mail"
                title="Email"
                subtext="faiz@0xfzz.my.id"
                href="mailto:faiz@0xfzz.my.id"
              />
            </Stack>

            <Card variant="default" padding="md">
              <ExperienceItem
                role="Backend Engineer"
                company="0xfzz Labs"
                period="2025 — Present"
                description={[
                  "Built resilient distributed services with strict schema validation and automated observability.",
                  "Unified frontend primitives and enforced spacing contracts across every route.",
                ]}
                tags={["Go", "TypeScript", "Docker"]}
              />
            </Card>

            <CollaboratingCTA />
          </Stack>
        </Section>
    </PageContainer>
  );
}
