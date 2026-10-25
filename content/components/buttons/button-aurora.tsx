/**
 * @title "Aurora Beam Button"
 * @description "Vibrant violet button featuring a luminous refracting light beam, smooth ring glow, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const auroraButtonVariants = cva(
  "relative inset-shadow-sm inset-shadow-white/40 inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-[#8347E9] font-medium text-white shadow-[#8347E9]/50 shadow-lg ring-2 ring-[#8347E9] transition-all duration-150 hover:bg-[#7335DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8347E9] focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface AuroraButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof auroraButtonVariants> {}

export function AuroraButton({
  className,
  size,
  children = "Get Started Free",
  disabled,
  ...props
}: AuroraButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(auroraButtonVariants({ size, className }))}
      {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-2 w-full rotate-8 bg-white blur-[7px]"
      />
      {children}
    </button>
  );
}

export default AuroraButton;
