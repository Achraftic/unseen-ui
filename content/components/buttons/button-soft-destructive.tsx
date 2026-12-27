/**
 * @title "Soft Destructive Button"
 * @description "Refined danger action button with a soft tinted background, tactile inset shadow, and shadcn-style size variants."
 * @new
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const softDestructiveVariants = cva(
  "inset-shadow-destructive/20 border-destructive/10 bg-destructive/10 text-destructive shadow-destructive/5 hover:bg-destructive/15 focus-visible:ring-destructive dark:inset-shadow-destructive/60 dark:bg-destructive/20 dark:hover:bg-destructive/30 inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium shadow-md inset-shadow-sm transition-all duration-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        default:
          "h-9 gap-2 rounded-md px-4 py-2 text-sm has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-4",
        xs: "h-6 gap-1 rounded-sm px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-sm px-3 has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 rounded-lg px-6 has-[>svg]:px-4 [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-sm [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-sm",
        "icon-lg": "size-10 rounded-lg",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface SoftDestructiveButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof softDestructiveVariants> {}

export function SoftDestructiveButton({
  className,
  size,
  children = "Delete Account",
  disabled,
  ...props
}: SoftDestructiveButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(softDestructiveVariants({ size, className }))}
      {...props}>
      {children}
    </button>
  );
}

export default SoftDestructiveButton;
