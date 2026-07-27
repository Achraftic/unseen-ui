import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-sm outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow shadow-primary/20 hover:shadow-primary/40 dark:bg-primary dark:shadow-primary/40 dark:hover:bg-primary/80 dark:hover:shadow-primary/40",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline:
          "border border-input/60 text-foreground shadow-xs hover:border-input hover:bg-input/10 dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary/50 text-secondary-foreground shadow hover:bg-secondary/70 hover:text-secondary-foreground",
        ghost: "hover:bg-secondary/50 dark:hover:bg-accent/50",
        link: "inset-shadow-background inset-shadow-sm scale-100 rounded-full bg-gradient-to-b from-foreground/65 to-foreground font-light text-background shadow-md shadow-muted-foreground/60 focus:scale-100 active:scale-95 active:shadow-inner",

        fancy:
          "inset-shadow-background/90 inset-shadow-sm bg-gradient-to-b from-foreground to-foreground/90 text-background shadow-md shadow-muted-foreground/60 dark:inset-shadow-background/40",
        card: "rounded-full border-white/30 bg-primary/90 text-primary-foreground shadow hover:bg-primary",
        normal: "bg-foreground text-background text-foreground shadow-sm hover:bg-background/70",
        glass:
          "tech-item inset-shadow-muted-foreground/35 inset-shadow-sm inline-flex items-center gap-2 rounded-3xl bg-gradient-to-l from-muted/50 to-background px-5 py-2.5 font-medium text-foregroundshadow-sm backdrop-blur transition hover:shadow-md",
        gradient:
          "relative overflow-hidden bg-gradient-to-tr from-accent/90 via-primary to-accent/70 text-primary-foreground shadow-md shadow-primary/20 ring-1 ring-primary/30 hover:from-accent hover:to-accent/90 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98]",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 rounded-md px-3 text-xs has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",

        xl: "h-12 rounded-md px-7 text-base has-[>svg]:px-8 max-md:h-11 max-md:text-sm",
        icon: "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
