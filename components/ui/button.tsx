import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 border-none group",
        ink:
          "bg-foreground text-background hover:bg-foreground/85 border-none",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 border-none",
        outline:
          "border border-border-hover bg-muted text-subtitle hover:bg-accent hover:text-foreground",
        "outline-link":
          "border border-primary/35 bg-background text-link hover:bg-primary/5 hover:border-primary group",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/90 border-none group",
        accent:
          "bg-accent text-accent-foreground border border-border/50 hover:bg-accent/90",
        ghost: "hover:bg-accent hover:text-accent-foreground border-none",
        link: "text-link underline decoration-link/40 underline-offset-4 hover:decoration-link border-none",
        back: "text-link hover:underline underline-offset-4 border-none group",
        "back-bold": "text-link/80 hover:text-link border-none group",
        "inline-action": "text-link underline-offset-4 hover:underline border-none group",
        nav: "text-link/85 hover:text-link hover:underline underline-offset-4 border-none relative",
        "nav-active": "text-foreground border-none relative",
        "nav-mobile": "text-lg text-link/85 hover:text-link hover:underline underline-offset-4 border-none justify-start py-2",
        "nav-mobile-active": "text-lg text-foreground border-none justify-start py-2",
        "icon-muted": "text-muted-foreground hover:text-foreground border-none",
        "icon-link": "text-link/80 hover:text-link border-none",
        "dropdown-item": "justify-start text-subtitle hover:bg-muted hover:text-foreground border-none rounded-md",
        "dropdown-item-active": "justify-start bg-muted text-foreground border-none rounded-md",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-8",
        action: "h-12 px-4 text-sm rounded-lg",
        "action-lg": "h-12 px-8 text-sm rounded-lg",
        icon: "h-9 w-9",
        "icon-sm": "h-9 w-9 md:h-5 md:w-5 p-0",
        inline: "h-auto p-0 gap-1.5",
        nav: "h-auto px-0 py-1",
      },
      align: {
        default: "",
        between: "w-full justify-between",
        full: "w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      align: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, align, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, align, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
