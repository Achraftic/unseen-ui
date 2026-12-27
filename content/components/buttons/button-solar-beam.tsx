/**
 * @title "Solar Beam Button"
 * @description "Vibrant solar orange button with a luminous lower reflection, ring glow, and shadcn-style size variants."
 * @new
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const solarButtonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-[#FF5C00] font-medium text-white shadow-lg ring-2 inset-shadow-sm shadow-[#FF5C00]/45 ring-[#FF5C00] inset-shadow-white/80 transition-all duration-150 hover:bg-[#E65000] focus-visible:ring-2 focus-visible:ring-[#FF5C00] focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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
