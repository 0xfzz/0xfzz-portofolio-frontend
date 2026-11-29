import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Verified Nerd Fonts v3.5.1 (Symbols Nerd Font) Unicode codepoints.
 */
export const ICON_MAP = {
  // Social & Contact
  Github: "\uf09b",
  Linkedin: "\uf0e1",
  Mail: "\uf0e0",
  Twitter: "\uf099",
  Globe: "\uf0ac",
  Dribbble: "\uf17d",
  Instagram: "\uf16d",
  Facebook: "\uf09a",
  Youtube: "\uf16a",
  Twitch: "\uf1e8",
  Figma: "\ue7da",
  Discord: "\uf1ff",
  Telegram: "\uf2c6",
  Send: "\uf1d8",

  // Navigation & Actions
  Download: "\uf019",
  Menu: "\uf0c9",
  Close: "\uf00d",
  ArrowLeft: "\uf060",
  ArrowRight: "\uf061",
  ChevronRight: "\uf054",
  ExternalLink: "\uf08e",
  Sun: "\uf185",
  Monitor: "\uf108",
  Moon: "\uf186",

  // Tech & Expertise
  Layers: "\uebd2",
  Database: "\uf1c0",
  Cloud: "\uf0c2",
  ShieldCheck: "\uf132",
  Gauge: "\u{f029a}",
  BarChart3: "\uf080",
  Code: "\uf121",
  Code2: "\ueac4",
  Terminal: "\uf120",
  Cpu: "\uf2db",
  Server: "\uf233",
  HardDrive: "\uf0a0",
  Smartphone: "\ued08",
  Layout: "\u{f0574}",
  Palette: "\uefcc",
  Search: "\uf002",
  Lock: "\uf023",
  Zap: "\uf0e7",
  Settings: "\uf013",
  Activity: "\u{f0430}",
  Infinity: "\uedfe",
} as const;

export type IconName = keyof typeof ICON_MAP;
export const ICON_NAMES = Object.keys(ICON_MAP) as IconName[];

const iconVariants = cva(
  "font-nerd inline-flex items-center justify-center shrink-0 leading-none select-none",
  {
    variants: {
      size: {
        xs: "w-3 h-3 text-xs",
        sm: "w-4 h-4 text-sm",
        md: "w-5 h-5 text-lg",
        lg: "w-6 h-6 text-xl",
        xl: "w-8 h-8 text-3xl",
      },
      tone: {
        default: "text-foreground",
        subtitle: "text-subtitle",
        muted: "text-muted-foreground",
        meta: "text-meta",
        link: "text-link",
        subtle: "text-foreground opacity-70",
        dim: "text-foreground opacity-80",
        inherit: "text-current",
      },
      frame: {
        none: "",
        tile: "w-12 h-12 text-xl bg-tile rounded-xl text-link group-hover:bg-primary group-hover:text-white transition-colors duration-300",
      },
      motion: {
        none: "",
        back: "transition-transform group-hover:-translate-x-1",
        forward: "transition-transform group-hover:translate-x-1",
        "up-right": "transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
      },
    },
    defaultVariants: {
      size: "sm",
      tone: "inherit",
      frame: "none",
      motion: "none",
    },
  }
);

export interface IconProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof iconVariants> {
  /** Semantic icon key from ICON_MAP (falls back to `fallback` if unknown). */
  name: string;
  fallback?: IconName;
}

/**
 * Single Nerd Font glyph icon primitive shared across the entire application.
 */
function Icon({
  name,
  fallback = "Globe",
  size,
  tone,
  frame,
  motion,
  className,
  ...props
}: IconProps) {
  const resolvedName = (name in ICON_MAP ? name : fallback) as IconName;
  const glyph = ICON_MAP[resolvedName];

  return (
    <span
      aria-hidden="true"
      data-icon={resolvedName}
      className={cn(iconVariants({ size, tone, frame, motion }), className)}
      {...props}
    >
      {glyph}
    </span>
  );
}

export { Icon, iconVariants };
