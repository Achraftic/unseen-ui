/**
 * @title "Solar Beam Button"
 * @description "Vibrant solar orange button with luminous lower ambient light reflection, ring glow, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const solarButtonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-[#FF5C00] font-medium text-white shadow-lg ring-2 inset-shadow-sm shadow-[#FF5C00]/45 ring-[#FF5C00] inset-shadow-white/80 transition-all duration-150 hover:bg-[#E65000] focus-visible:ring-2 focus-visible:ring-[#FF5C00] focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface SolarBeamButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof solarButtonVariants> {}

export function SolarBeamButton({
  className,
  size,
  children = "Get Started Free",
  disabled,
  ...props
}: SolarBeamButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(solarButtonVariants({ size, className }))}
      {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-2 w-16 rotate-0 rounded-t-full bg-white blur-sm"
      />
      {children}
    </button>
  );
}

export default SolarBeamButton;
