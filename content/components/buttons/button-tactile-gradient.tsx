/**
 * @title "Tactile Gradient Button"
 * @description "Deep electric blue button with tactile top inset highlight, downward gradient, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const tactileGradientVariants = cva(
  "inset-shadow-[#e9e8e5] inset-shadow-xs inline-flex shrink-0 cursor-pointer items-center justify-center border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-white shadow-xs transition-all duration-150 hover:bg-[#004BD9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0055FF] focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface TactileGradientButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof tactileGradientVariants> {}

export function TactileGradientButton({
  className,
  size,
  children = "Primary Action",
  disabled,
  ...props
}: TactileGradientButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(tactileGradientVariants({ size, className }))}
      {...props}>
      {children}
    </button>
  );
}

export default TactileGradientButton;
