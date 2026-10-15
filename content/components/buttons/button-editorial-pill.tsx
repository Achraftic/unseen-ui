/**
 * @title "Editorial Pill Button"
 * @description "Sophisticated editorial button with serif italic typography, separate arrow medallion badge, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

const editorialPillVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-primary hover:bg-transparent transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none",
  {
    variants: {
      size: {
        xs: "p-0.5 gap-0.5",
        sm: "p-0.5 gap-0.5",
        default: "p-1 gap-0.5",
        lg: "p-1.5 gap-1",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const editorialLabelVariants = cva(
  "rounded-full bg-primary font-serif text-primary-foreground italic transition-colors leading-none",
  {
    variants: {
      size: {
        xs: "py-1 px-2.5 text-xs",
        sm: "py-1.5 px-3 text-xs",
        default: "py-2.5 px-4 text-sm",
        lg: "py-3 px-6 text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const editorialIconVariants = cva(
  "flex shrink-0 aspect-square items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0",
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
  children,
  icon,
  disabled,
  ...props
}: EditorialPillButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(editorialPillVariants({ size, className }))}
      {...props}
    >
      <span className={cn(editorialLabelVariants({ size }))}>
        {children}
      </span>
      <div className={cn(editorialIconVariants({ size }))}>
        {icon ?? (
          <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </div>
    </button>
  );
}

export function ButtonEditorialPillSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <EditorialPillButton size="xs">Extra Small</EditorialPillButton>
      <EditorialPillButton size="sm">Small</EditorialPillButton>
      <EditorialPillButton size="default">Default</EditorialPillButton>
      <EditorialPillButton size="lg">Large</EditorialPillButton>
    </div>
  );
}

export function ButtonEditorialPillWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <EditorialPillButton size="xs">Book a call</EditorialPillButton>
      <EditorialPillButton size="sm">Schedule meeting</EditorialPillButton>
      <EditorialPillButton size="default">Consultation</EditorialPillButton>
      <EditorialPillButton size="lg">Reserve session</EditorialPillButton>
    </div>
  );
}

export default function ButtonEditorialPillPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <EditorialPillButton>
        Book a call
      </EditorialPillButton>
    </div>
  );
}
