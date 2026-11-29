# Frontend Conventions — 0xfzz-portofolio-frontend

Binding conventions for UI code in this repo. Established during the unify-portfolio-components run (20260903-220510); recompressed to the compact scale by the ui-compact-polish run (20260904-191406). Keep them for every new component and edit.

## Pinned scale

The only allowed values for touched code. Reuse these exact class strings instead of inventing new ones.

| Concern | Pinned classes |
|---|---|
| Container | `container mx-auto max-w-5xl px-4 md:px-8` |
| Page rhythm | `pt-20 pb-8 md:pt-24 md:pb-10` |
| Section rhythm | `py-6 md:py-8` |
| List & grid gaps | `gap-3` (project, blog, contact, awards stacks) |
| Card padding | `p-5` (text cards) · `p-4` (image/tile cards) · `p-5 md:p-6` (callout cards) |
| Heading → content | `mb-5 md:mb-6` |

Reference implementations: `components/layout/PageContainer.tsx` (container + page rhythm), `components/home/{AboutMe,TechStack,Projects}.tsx` (section rhythm), `components/layout/PageHeader.tsx` (heading rhythm).

## Pinned type scale

Established by the blue-trio rebrand run (20260904-214756) and refined with a 4-tone ink hierarchy + blue redirect semantics. One family: Inter everywhere via `body` `font-sans` inheritance — no per-component font classes. Fira Code stays for code (`--font-mono`) plus one deliberate brand exception: the `0xfzz` logo mark in `components/navbar/Logo.tsx` keeps its inline Fira Code styling. Uniform weight (`font-normal`): hierarchy uses tone colors (`text-foreground` title -> `text-subtitle` subtitle -> `text-muted-foreground` content -> `text-meta` metadata, plus `text-link` cobalt blue reserved strictly for links and redirect actions) and scale (`display`..`meta`) rather than bold/medium weights — including Hero's alternating word tones (`text-foreground` vs `text-muted-foreground`). One line-height rule: `leading-tight` on pinned headings; the Hero display h1's `leading-[1.1]` is the single pinned exception.

| Rung | Variant & Classes |
|---|---|
| Hero display h1 | `display`: `text-5xl md:text-7xl tracking-tight leading-display text-foreground` (+ `tone="muted"` for secondary words) |
| Page h1 (all detail/listing pages) | `h1`: `text-xl md:text-2xl tracking-tight leading-tight text-foreground` |
| Section h2 | `h2`: `text-lg md:text-xl tracking-tight leading-tight text-foreground` |
| Card / Role h3 | `h3`: `text-base tracking-tight leading-tight text-foreground` |
| Section label / Tile title | `label`: `text-sm text-foreground` |
| Hero lede | `lede`: `text-base md:text-lg text-subtitle leading-relaxed` |
| Page / Section subtitle | `subtitle`: `text-sm text-subtitle leading-relaxed` |
| Card / List body content | `body`: `text-sm text-muted-foreground leading-relaxed` |
| Meta / Caption | `meta`: `text-xs text-meta` |

Naming debt (deliberate, do not "fix" silently): `--color-primary` and `--color-secondary` both revalued to `#0000E6` in this run — the token names predate the rebrand and are byte-pinned by unit tests; renaming either breaks ~20 pinned assertions and is its own future sign-off.

## Sentence case

Screen UI must be sentence case: **no `uppercase` and no `tracking-wide[rst]` classes anywhere in `app/`, `components/`, or `lib/`** — the paired wide tracking only existed to letter-space the uppercase look. `lib/cv/ResumePDF.tsx` is exempt (the PDF keeps its `textTransform: "uppercase"`). `tracking-tight` on large headings is fine (opposite direction). Mechanical gate:

```bash
rg -n 'uppercase|tracking-wider|tracking-widest|tracking-wide' app components lib --glob '!lib/cv/ResumePDF.tsx'   # expected: zero hits
```

## Component & Primitive Conventions

- **1 primitive per concern (`components/ui/`).**
  - Layout & spacing: `Container`, `Section`, `Stack`, `Grid`, `BulletDot` (`components/ui/layout.tsx`)
  - Surfaces & cards: `Card` (`components/ui/card.tsx`)
  - Typography: `Text` (`components/ui/typography.tsx`)
  - Icons: `Icon` (`components/ui/icon.tsx`, powered by self-hosted `SymbolsNerdFont.woff2` / `--font-nerd`)
  - Controls & indicators: `Button` (`components/ui/button.tsx`), `Badge` (`components/ui/badge.tsx`), `Skeleton` (`components/ui/skeleton.tsx`)
- **Only make a new component when existing primitives cannot cover it.** Never create orphan wrappers or self-made raw HTML chips/cards/headers.
- **Linted spacing.** `eslint.config.mjs` enforces `shadcn/no-restyle` (denying spacing/margin/padding overrides on primitives) and `design-system/no-raw-spacing` (forbidding raw `p-*`, `m-*`, `gap-*`, `space-*` classes outside `components/ui/**`).
- **Component Gallery.** View all primitives, Nerd Font icons, and composed components live at `/components` (`app/components/page.tsx`).
- **Tokens over hex & brackets.** `@theme` tokens in `app/globals.css` (`--color-*`, `--text-*`, `--leading-*`, `--font-*`) are the single source of truth. Zero arbitrary bracket classes.
- **`cn()` is extended `twMerge(clsx(...))`** (`lib/utils.ts`) with custom `@theme` `font-size`, `leading`, and `font-family` groups registered.
- **Tag-filtered lists** use `components/shared/TagFilterHeader.tsx` and `components/shared/TagFilterGrid.tsx`. Don't re-implement `useState("All")` filtering anywhere else.

## Known exceptions (deliberate, do not "fix" silently)

1. **Blog detail route `px-4` pair — resolved by scale (20260904-191406).** The new pinned container padding *is* `px-4 md:px-8`, so the inner `px-4` blocks in `app/blog/[slug]/page.tsx`, `app/blog/[slug]/loading.tsx`, `components/blog/BlogDetailHeader.tsx`, and `BlogDetailContent.tsx` now coincide with the scale. Nothing left to sign off; kept here as a historical record, not an open exception.
2. **`components/project-details/ProjectContent.tsx` raw `<span>` chips** — the "Technologies Leveraged" chips are raw spans with bespoke classes, not `Badge`. Exact class parity beat unification in the unify run (D6). The spans are now sentence case (de-uppercased in place by the ui-compact-polish run) but remain raw spans — do not migrate them to `Badge` silently.
3. **`hover:border-border-hover` no-op** — `components/blog/BlogCard.tsx` references a `border-hover` token that does not exist in `@theme`; the class silently does nothing. Recorded as a NIT; removing it or adding the token is a separate sign-off (D7).
4. **Keyword color classes stay** — `group-hover:text-black`, `text-white`, etc. are allowed as-is; the zero-hex rule covers hex literals only.
5. **Hero commented-out image block** — `components/home/Hero.tsx` carries a commented-out JSX block; its className references tokenized colors only. Keep the block hex-free if it is ever edited or re-enabled.
