import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactElement } from "react";
import { OG_THEME } from "@/lib/og-theme";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

type OgFont = {
  name: string;
  data: ArrayBuffer;
  style: "normal";
  weight: 400 | 600;
};

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength
  ) as ArrayBuffer;
}

let fontsPromise: Promise<OgFont[]> | undefined;

export function loadOgFonts(): Promise<OgFont[]> {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      readFile(join(process.cwd(), "assets/fonts/FiraCode-Regular.ttf")),
      readFile(join(process.cwd(), "assets/fonts/FiraCode-SemiBold.ttf")),
    ]).then(([regular, semiBold]) => [
      {
        name: "Fira Code",
        data: toArrayBuffer(regular),
        style: "normal" as const,
        weight: 400 as const,
      },
      {
        name: "Fira Code",
        data: toArrayBuffer(semiBold),
        style: "normal" as const,
        weight: 600 as const,
      },
    ]);
  }

  return fontsPromise;
}

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}

export interface OgCardProps {
  prompt: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  meta?: string[];
  tags?: string[];
  brand: string;
}

export function renderOgCard({
  prompt,
  eyebrow,
  title,
  subtitle,
  meta = [],
  tags = [],
  brand,
}: OgCardProps): ReactElement {
  const titleSize = title.length > 56 ? 52 : title.length > 36 ? 60 : 72;

  return (
    <div
      style={{
        width: 1200,
        height: 630,
        display: "flex",
        backgroundColor: OG_THEME.background,
        color: OG_THEME.foreground,
        fontFamily: "Fira Code",
        padding: 44,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: OG_THEME.surface,
          border: `2px solid ${OG_THEME.border}`,
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 66,
            padding: "0 26px",
            backgroundColor: OG_THEME.codeBlock,
            borderBottom: `2px solid ${OG_THEME.border}`,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                backgroundColor: OG_THEME.terminalRed,
              }}
            />
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                backgroundColor: OG_THEME.terminalYellow,
              }}
            />
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                backgroundColor: OG_THEME.terminalGreen,
              }}
            />
            <div
              style={{
                marginLeft: 12,
                fontSize: 18,
                color: OG_THEME.muted,
              }}
            >
              {prompt}
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 2,
              color: OG_THEME.primary,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
            padding: "36px 52px",
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 600,
              lineHeight: 1.15,
              color: OG_THEME.foreground,
              letterSpacing: -1.5,
            }}
          >
            {truncate(title, 88)}
          </div>

          {subtitle && (
            <div
              style={{
                fontSize: 26,
                lineHeight: 1.45,
                color: OG_THEME.subtitle,
              }}
            >
              {truncate(subtitle, 168)}
            </div>
          )}

          {tags.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginTop: 4,
              }}
            >
              {tags.slice(0, 5).map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: `1px solid ${OG_THEME.border}`,
                    backgroundColor: OG_THEME.codeBlock,
                    color: OG_THEME.muted,
                    fontSize: 18,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 52px 30px",
            fontSize: 20,
            color: OG_THEME.muted,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", color: OG_THEME.foreground }}>
            {brand}
          </div>
          {meta.length > 0 && (
            <div style={{ display: "flex", gap: 18 }}>
              {meta.map((item) => (
                <div key={item} style={{ display: "flex" }}>
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
