/**
 * @title "Editorial Pill Button"
 * @description "Editorial pill button with serif typography, an arrow medallion, and shadcn-style size variants."
 * @new
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export const editorialPillVariants = cva(
  "group border-primary focus-visible:ring-ring relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-all duration-200 hover:bg-transparent focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",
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
  "bg-primary text-primary-foreground rounded-full font-serif leading-none italic transition-colors",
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
  "border-primary bg-primary text-primary-foreground flex aspect-square shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0",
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
  iconOnly?: boolean;
}

export function EditorialPillButton({
  className,
  size = "default",
  children = "Explore All",
  icon,
  iconOnly = false,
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
