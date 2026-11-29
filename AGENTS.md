<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design System & Linting Rules

This codebase uses `@shadcn/lint` and `design-system/no-raw-spacing` to strictly enforce design system consistency:
- After making changes, run `bun run lint` and fix all errors.
- Reuse the single-source primitives in `components/ui/` (`Container`, `Section`, `Stack`, `Grid`, `Card`, `Text`, `Button`, `Badge`, `Icon`, `Skeleton`). Only create a new component if existing primitives cannot cover the case.
- Never pass raw padding, margin, or gap/space classes outside `components/ui/`; use layout primitives (`Container`, `Section`, `Stack`, `Grid`, `Card`) or variant props.
- Use `<Icon name="..." />` (self-hosted Nerd Fonts) for all UI icons.
- Never override design-system component internal styles with raw classes. Use variants and sizes.
- Never use raw/un-themed colors. Use tokens defined in `@theme` in `app/globals.css`.
- Use scale values and `@theme` tokens rather than arbitrary brackets.
- Do not use inline `style={{ ... }}` for styling on web JSX elements; use classes or CSS custom properties.
- Browse and verify all primitives and composed components at `/components` (`app/components/page.tsx`).
