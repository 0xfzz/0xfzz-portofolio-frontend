import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary/10 text-secondary hover:bg-secondary/20",
        neutral:
          "border-transparent cursor-default select-none",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
      chip: {
        "filter-active":
          "px-4 py-1.5 text-xs rounded-md transition-all cursor-pointer border-none bg-foreground text-background",
        "filter-inactive":
          "px-4 py-1.5 text-xs rounded-md transition-all cursor-pointer border-none bg-chip/80 text-subtitle hover:bg-chip hover:text-foreground",
        "stack-lg":
          "px-5 py-2.5 text-sm bg-chip/80 text-subtitle border-none rounded-md",
        overlay:
          "bg-chip text-foreground border-none px-2.5 py-1 text-xs rounded-md shadow-sm",
        "overlay-sm":
          "bg-chip text-foreground border-none px-2.5 py-1 text-xs rounded-md shadow-sm",
        tag: "bg-chip/40 text-subtitle border-none px-2.5 py-1 text-xs rounded-md",
        "tag-sm":
          "bg-chip/40 text-subtitle border-none px-2.5 py-1 text-xs rounded-md",
        "meta-tag":
          "bg-chip/40 text-subtitle border-none px-2.5 py-1 text-xs rounded-md whitespace-nowrap",
        experience:
          "bg-accent text-subtitle border-none px-2.5 py-1 text-xs rounded-md",
        tech:
          "bg-accent text-subtitle border-none px-2.5 py-1 text-xs rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, chip, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, chip }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
