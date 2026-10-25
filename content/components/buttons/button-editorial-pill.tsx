/**
 * @title "Editorial Pill Button"
 * @description "Sophisticated editorial button with serif italic typography, separate arrow medallion badge, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

export const editorialPillVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-primary transition-all duration-200 hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",
  {
    variants: {
      size: {
        xs: "gap-0.5 p-0.5",
        sm: "gap-0.5 p-0.5",
        default: "gap-0.5 p-1",
        lg: "gap-1 p-1.5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const editorialLabelVariants = cva(
  "rounded-full bg-primary font-serif text-primary-foreground italic leading-none transition-colors",
  {
    variants: {
      size: {
        xs: "px-2.5 py-1 text-xs",
        sm: "px-3 py-1.5 text-xs",
        default: "px-4 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const editorialIconVariants = cva(
  "flex aspect-square shrink-0 items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      size: {
        xs: "p-1 [&_svg:not([class*='size-'])]:size-3",
        sm: "p-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        default: "p-2 [&_svg:not([class*='size-'])]:size-4.5",
        lg: "p-2.5 [&_svg:not([class*='size-'])]:size-5.5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface EditorialPillButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof editorialPillVariants> {
  icon?: React.ReactNode;
}

export function EditorialPillButton({
  className,
  size = "default",
  children = "Explore All",
  icon,
  disabled,
  ...props
}: EditorialPillButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(editorialPillVariants({ size, className }))}
      {...props}>
      <span className={cn(editorialLabelVariants({ size }))}>{children}</span>
      <div className={cn(editorialIconVariants({ size }))}>
        {icon ?? (
          <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </div>
    </button>
  );
}

export default EditorialPillButton;
