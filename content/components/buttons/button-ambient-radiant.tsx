/**
 * @title "Ambient Radiant Button"
 * @description "Radiant trichrome gradient button with violet glow ring, subtle luster, and shadcn-style size variants."
 * @new
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const ambientRadiantVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gradient-to-tr from-white via-[#8347E9] to-white font-medium text-white shadow-sm ring-1 ring-[#8347E9] transition-all duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-[#8347E9] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface AmbientRadiantButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof ambientRadiantVariants> {}

export function AmbientRadiantButton({
  className,
  size,
  children = "Upgrade Plan",
  disabled,
  ...props
}: AmbientRadiantButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(ambientRadiantVariants({ size, className }))}
      {...props}>
      {children}
    </button>
  );
}

export default AmbientRadiantButton;
