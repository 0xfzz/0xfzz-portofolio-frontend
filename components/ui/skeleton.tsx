import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const skeletonVariants = cva("animate-pulse bg-border-subtle/50", {
  variants: {
    variant: {
      default: "rounded-md",
      card: "rounded-2xl",
      avatar: "rounded-full",
      badge: "rounded-sm",
      hero: "rounded-4xl",
      tile: "rounded-xl",
      circle: "rounded-full",
    },
    size: {
      default: "",
      "card-sm": "h-32 w-full",
      "card-md": "h-62.5 w-full",
      "card-lg": "h-112.5 w-full",
      "card-featured": "h-100 w-full",
      tile: "h-24 w-full",
      chip: "h-10 w-24",
      dot: "w-1.5 h-1.5 shrink-0",
      "media-article": "aspect-21/9 w-full",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

function Skeleton({ className, variant, size, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(skeletonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Skeleton, skeletonVariants };
