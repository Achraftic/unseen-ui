/**
 * @title "Grayless Button"
 * @description "Refined neutral button featuring an upper crescent ambient light reflection, subtle ring glow, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const graylessButtonVariants = cva(
  "relative inset-shadow-neutral-300/70 inset-shadow-xs inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-neutral-500 font-medium text-white shadow-md shadow-neutral-500/45 ring-1 ring-neutral-500 transition-colors duration-150 ease-in-out hover:bg-neutral-600 focus-visible:ring-1 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 gap-1.5 px-3 text-xs has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 gap-1.5 px-4 text-xs has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-10 gap-2 px-6 text-sm has-[>svg]:px-4.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 gap-2.5 px-8 text-base has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface GraylessButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof graylessButtonVariants> {}

export function GraylessButton({
  className,
  size,
  children = "Get Started Free",
  disabled,
  ...props
}: GraylessButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(graylessButtonVariants({ size, className }))}
      {...props}>
      <span
        aria-hidden="true"
        className="mask-b-from-3% pointer-events-none absolute top-[3px] h-4 w-5/6 rotate-0 rounded-full bg-neutral-400/70"
      />
      {children}
    </button>
  );
}

export default GraylessButton;
