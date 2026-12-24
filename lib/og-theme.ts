/**
 * Literal hex mirrors of the @theme tokens in app/globals.css.
 * ImageResponse renders through Satori and cannot read CSS custom properties,
 * so OG/Twitter images consume these values directly.
 */
export const OG_THEME = {
  background: "#09090b",
  surface: "#111114",
  foreground: "#fafafa",
  subtitle: "#d4d4d8",
  muted: "#a1a1aa",
  border: "#27272a",
  primary: "#2b59ff",
  terminalRed: "#ff5f56",
  terminalYellow: "#ffbd2e",
  terminalGreen: "#27c93f",
  codeBlock: "#121216",
} as const;
