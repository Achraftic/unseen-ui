/**
 * @title "Soft Destructive Button"
 * @description "Refined danger action button with soft tinted red background, tactile inset shadow, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { AlertCircle, Trash2, XCircle } from "lucide-react";

const softDestructiveVariants = cva(
  "inset-shadow-destructive/20 inset-shadow-sm inline-flex shrink-0 cursor-pointer items-center justify-center border border-destructive/10 bg-destructive/10 font-medium text-destructive shadow-destructive/5 shadow-md transition-all duration-150 hover:bg-destructive/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none dark:inset-shadow-destructive/60 dark:bg-destructive/20 dark:hover:bg-destructive/30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 gap-1.5 rounded-md px-2.5 text-xs has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 gap-1.5 rounded-md px-3 text-xs has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        default:
          "h-9 gap-2 rounded-lg px-4 text-sm has-[>svg]:px-3.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-11 gap-2.5 rounded-lg px-6 text-base has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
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
  children,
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

export function ButtonSoftDestructiveSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <SoftDestructiveButton size="xs">Extra Small</SoftDestructiveButton>
      <SoftDestructiveButton size="sm">Small</SoftDestructiveButton>
      <SoftDestructiveButton size="default">Default</SoftDestructiveButton>
      <SoftDestructiveButton size="lg">Large</SoftDestructiveButton>
    </div>
  );
}

export function ButtonSoftDestructiveWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <SoftDestructiveButton size="xs">
        <XCircle />
        <span>Remove</span>
      </SoftDestructiveButton>
      <SoftDestructiveButton size="sm">
        <XCircle />
        <span>Remove</span>
      </SoftDestructiveButton>
      <SoftDestructiveButton size="default">
        <AlertCircle />
        <span>Delete Account</span>
      </SoftDestructiveButton>
      <SoftDestructiveButton size="lg">
        <Trash2 />
        <span>Delete Permanently</span>
      </SoftDestructiveButton>
    </div>
  );
}

export default function ButtonSoftDestructivePreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <SoftDestructiveButton>
        <AlertCircle />
        <span>Delete Account</span>
      </SoftDestructiveButton>
    </div>
  );
}
