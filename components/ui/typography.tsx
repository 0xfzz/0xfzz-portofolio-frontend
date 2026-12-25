import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    variant: {
      display: "text-5xl md:text-7xl tracking-tight leading-display text-foreground",
      h1: "text-xl md:text-2xl tracking-tight leading-tight text-foreground",
      h2: "text-lg md:text-xl tracking-tight leading-tight text-foreground",
      h3: "text-base tracking-tight leading-tight text-foreground",
      label: "text-sm text-foreground",
      lede: "text-base md:text-lg text-subtitle leading-relaxed",
      subtitle: "text-sm text-subtitle leading-relaxed",
      body: "text-sm text-muted-foreground leading-relaxed",
      meta: "text-xs text-meta",
      "meta-accent": "text-xs text-subtitle whitespace-nowrap",
      mono: "font-mono text-base md:text-lg text-foreground",
      "mono-xs": "font-mono text-xs text-meta",
      "logo-mark": "font-mono",
      "logo-name": "",
      "logo-sep": "text-muted-foreground/30",
    },
    tone: {
      default: "",
      foreground: "text-foreground",
      subtitle: "text-subtitle",
      muted: "text-muted-foreground",
      meta: "text-meta",
      link: "text-link",
      accent: "text-secondary",
    },
    weight: {
      default: "",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      extrabold: "font-extrabold",
    },
    hover: {
      none: "",
      ink: "group-hover:text-black transition-colors",
      foreground: "group-hover:text-foreground transition-colors",
      link: "group-hover:text-link group-hover:underline underline-offset-4 transition-colors",
      "link-color": "group-hover:text-link transition-colors",
      "link-underline": "group-hover:underline underline-offset-4 transition-colors",
    },
    clamp: {
      none: "",
      "2": "line-clamp-2",
      "3": "line-clamp-3",
    },
    measure: {
      none: "",
      sm: "max-w-md",
      md: "max-w-xl",
      lg: "max-w-2xl",
      xl: "max-w-4xl",
      full: "w-full",
    },
    align: {
      default: "",
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    whitespace: {
      default: "",
      "pre-line": "whitespace-pre-line",
      nowrap: "whitespace-nowrap",
    },
    balance: {
      none: "",
      balance: "text-balance",
    },
    opacity: {
      default: "",
      "20": "opacity-20",
      "40": "opacity-40",
      "50": "opacity-50",
      "60": "opacity-60",
    },
  },
  defaultVariants: {
    variant: "body",
    tone: "default",
    weight: "default",
    hover: "none",
    clamp: "none",
    measure: "none",
    align: "default",
    whitespace: "default",
    balance: "none",
    opacity: "default",
  },
});

type TextElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "li"
  | "blockquote";

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof textVariants> {
  as?: TextElement;
}

/**
 * Single typography primitive enforcing a cohesive type scale and 4-tone ink hierarchy
 * (foreground title -> subtitle -> content body -> meta, plus blue link tone).
 */
function Text({
  as = "p",
  variant,
  tone,
  weight,
  hover,
  clamp,
  measure,
  align,
  whitespace,
  balance,
  opacity,
  className,
  children,
  ...props
}: TextProps) {
  const Component = as;
  return (
    <Component
      className={cn(
        textVariants({
          variant,
          tone,
          weight,
          hover,
          clamp,
          measure,
          align,
          whitespace,
          balance,
          opacity,
        }),
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export { Text, textVariants };
