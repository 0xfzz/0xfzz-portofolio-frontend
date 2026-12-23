import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const containerVariants = cva("container mx-auto px-4 md:px-8", {
  variants: {
    maxWidth: {
      default: "max-w-5xl",
      "max-w-3xl": "max-w-3xl",
      "max-w-4xl": "max-w-4xl",
      "max-w-5xl": "max-w-5xl",
      "max-w-6xl": "max-w-6xl",
      "max-w-7xl": "max-w-7xl",
      "max-w-none": "max-w-none",
    },
    rhythm: {
      none: "",
      page: "pt-20 pb-8 md:pt-24 md:pb-10",
      "page-top": "pt-20 md:pt-24",
      "page-bottom": "pb-8 md:pb-10",
      hero: "py-0",
      header: "py-6 md:py-8",
      navbar: "h-16 flex items-center justify-between",
      footer: "flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 text-center md:text-left",
    },
  },
  defaultVariants: {
    maxWidth: "default",
    rhythm: "none",
  },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  as?: "div" | "header" | "main";
}

function Container({
  as = "div",
  maxWidth,
  rhythm,
  className,
  children,
  ...props
}: ContainerProps) {
  const Comp = as;
  return (
    <Comp className={cn(containerVariants({ maxWidth, rhythm }), className)} {...props}>
      {children}
    </Comp>
  );
}

const sectionVariants = cva("", {
  variants: {
    rhythm: {
      none: "",
      page: "pt-20 pb-8 md:pt-24 md:pb-10",
      "page-top": "pt-20 md:pt-24",
      hero: "pt-20 pb-6 md:pt-24 md:pb-8",
      section: "py-6 md:py-8",
      footer: "py-5 md:py-6",
      empty: "py-8 text-center",
      "top-sm": "pt-2",
      "top-md": "pt-4",
      "top-lg": "pt-6",
      "top-xl": "pt-8",
    },
    border: {
      none: "",
      top: "border-t border-border/40",
      bottom: "border-b border-border/40",
      left: "border-l border-border",
    },
    surface: {
      none: "",
      background: "bg-background",
      drawer: "bg-background shadow-2xl",
      glass: "bg-background/70 backdrop-blur-md",
      scrim: "backdrop-blur-md bg-black/15 dark:bg-black/50",
    },
    padding: {
      none: "",
      "inset-x-sm": "px-2",
      "inset-x-md": "px-4",
      drawer: "p-6",
    },
    margin: {
      none: "",
      "bottom-sm": "mb-4",
      "bottom-md": "mb-6",
      "bottom-lg": "mb-8",
      "bottom-xl": "mb-10",
      "top-md": "mt-6",
      "auto-top": "mt-auto",
    },
  },
  defaultVariants: {
    rhythm: "none",
    border: "none",
    surface: "none",
    padding: "none",
    margin: "none",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: "section" | "div" | "header" | "footer" | "aside" | "main" | "nav" | "article";
}

function Section({
  as = "section",
  rhythm,
  border,
  surface,
  padding,
  margin,
  className,
  children,
  ...props
}: SectionProps) {
  const Comp = as;
  return (
    <Comp
      className={cn(sectionVariants({ rhythm, border, surface, padding, margin }), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

const stackVariants = cva("flex", {
  variants: {
    direction: {
      col: "flex-col",
      row: "flex-row",
      wrap: "flex-row flex-wrap",
      "col-md-row": "flex-col md:flex-row",
      "col-lg-row": "flex-col lg:flex-row",
    },
    gap: {
      none: "gap-0",
      "2xs": "gap-0.5",
      xs: "gap-1.5",
      sm: "gap-2",
      "sm-md": "gap-3",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
      "hero-words": "gap-x-3 md:gap-x-5 gap-y-0",
      meta: "gap-x-4 gap-y-2",
      baseline: "gap-x-3",
      header: "gap-4 md:gap-6",
    },
    align: {
      stretch: "items-stretch",
      start: "items-start",
      center: "items-center",
      end: "items-end",
      baseline: "items-baseline",
      "md-baseline": "md:items-baseline",
      "md-center": "items-stretch md:items-center",
      "md-end": "md:items-end",
      "lg-center": "items-start lg:items-center",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      between: "justify-between",
      end: "justify-end",
      "md-start": "justify-center md:justify-start",
      "lg-end": "lg:justify-end",
    },
    padding: {
      none: "",
      "inset-x-xs": "px-2",
      "top-xs": "pt-1",
      "top-sm": "pt-2",
      "top-md": "pt-3",
      "top-lg": "pt-4",
      "top-xl": "pt-6",
    },
    margin: {
      none: "",
      "bottom-xs": "mb-2",
      "bottom-sm": "mb-3",
      "bottom-md": "mb-4",
      "bottom-lg": "mb-5",
      "bottom-xl": "mb-6",
      "bottom-header": "mb-5 md:mb-6",
      "bottom-2xl": "mb-8",
      "bottom-3xl": "mb-10",
      "bottom-float": "mb-3 md:mb-5",
      "auto-top": "mt-auto",
    },
    border: {
      none: "",
      top: "border-t border-border/40",
    },
    scroll: {
      none: "",
      "hidden-x": "min-w-0 flex-1 overflow-x-auto no-scrollbar",
    },
    motion: {
      none: "",
      float: "animate-float",
      "fly-in": "animate-fly-in",
    },
    opacity: {
      default: "",
      "60": "opacity-60",
    },
    placement: {
      none: "",
      relative: "relative",
      "dropdown-menu": "absolute right-0 top-full mt-1.5 z-50 min-w-28",
      "dropdown-menu-up": "absolute left-0 right-0 bottom-full mb-1.5 z-50",
      "photo-badge": "absolute left-1/2 -translate-x-1/2 -bottom-5 md:-bottom-7 z-10 w-max",
    },
  },
  defaultVariants: {
    direction: "col",
    gap: "none",
    align: "stretch",
    justify: "start",
    padding: "none",
    margin: "none",
    border: "none",
    scroll: "none",
    motion: "none",
    opacity: "default",
    placement: "none",
  },
});

export interface StackProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof stackVariants> {
  as?: "div" | "ul" | "ol" | "nav" | "li" | "span";
}

function Stack({
  as = "div",
  direction,
  gap,
  align,
  justify,
  padding,
  margin,
  border,
  scroll,
  motion,
  opacity,
  placement,
  className,
  children,
  ...props
}: StackProps) {
  const Comp = as;
  return (
    <Comp
      className={cn(
        stackVariants({
          direction,
          gap,
          align,
          justify,
          padding,
          margin,
          border,
          scroll,
          motion,
          opacity,
          placement,
        }),
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

const gridVariants = cva("grid", {
  variants: {
    cols: {
      "1": "grid-cols-1",
      "2": "grid-cols-1 md:grid-cols-2",
      "3": "grid-cols-1 md:grid-cols-3",
      cards: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      expertise: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
      detail: "grid-cols-1 lg:grid-cols-12",
      "tech-skeleton": "grid-cols-2 md:grid-cols-3",
    },
    gap: {
      none: "gap-0",
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-10",
    },
  },
  defaultVariants: {
    cols: "1",
    gap: "lg",
  },
});

export interface GridProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof gridVariants> {}

function Grid({ cols, gap, className, children, ...props }: GridProps) {
  return (
    <div className={cn(gridVariants({ cols, gap }), className)} {...props}>
      {children}
    </div>
  );
}

const bulletVariants = cva("w-1.5 h-1.5 rounded-full bg-chip shrink-0", {
  variants: {
    offset: {
      none: "",
      body: "mt-2",
    },
  },
  defaultVariants: {
    offset: "body",
  },
});

export interface BulletDotProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof bulletVariants> {}

function BulletDot({ offset, className, ...props }: BulletDotProps) {
  return <span aria-hidden="true" className={cn(bulletVariants({ offset }), className)} {...props} />;
}

export {
  Container,
  Section,
  Stack,
  Grid,
  BulletDot,
  containerVariants,
  sectionVariants,
  stackVariants,
  gridVariants,
  bulletVariants,
};
