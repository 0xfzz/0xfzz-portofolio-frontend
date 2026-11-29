import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva("", {
  variants: {
    variant: {
      default: "bg-surface rounded-2xl border border-border-subtle",
      interactive:
        "bg-surface rounded-2xl border border-border-subtle transition-colors duration-200 group-hover:bg-muted hover:border-link/40 group-hover:border-link/40",
      subtle: "bg-muted rounded-2xl border border-border-subtle",
      tile: "bg-surface rounded-2xl border border-border-subtle flex flex-col items-center justify-center text-center",
      callout:
        "bg-muted rounded-2xl border border-border-subtle flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-6",
      outline: "rounded-2xl border border-border-subtle",
      dropdown: "bg-surface rounded-xl border border-border-subtle shadow-lg p-1",
      "media-card": "relative aspect-video rounded-xl overflow-hidden border border-border-subtle",
      "media-article": "relative aspect-21/9 rounded-2xl overflow-hidden border border-border-subtle",
      "media-showcase": "relative aspect-video rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/50",
    },
    padding: {
      none: "p-0",
      sm: "p-4",
      md: "p-5",
      lg: "p-5 md:p-6",
      xl: "p-6",
    },
    align: {
      default: "",
      center: "text-center",
    },
    interactive: {
      none: "",
      group: "group block",
      "group-fill": "group flex flex-col h-full",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "none",
    align: "default",
    interactive: "none",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

/**
 * Single surface & card primitive with unified rounded-2xl geometry and white/muted surfaces.
 */
function Card({
  className,
  variant,
  padding,
  align,
  interactive,
  asChild = false,
  ...props
}: CardProps) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      className={cn(cardVariants({ variant, padding, align, interactive }), className)}
      {...props}
    />
  );
}

export { Card, cardVariants };
