/**
 * @title "Solar Beam Button"
 * @description "Vibrant solar orange button with luminous lower ambient light reflection, ring glow, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Flame, ArrowRight, Sun } from "lucide-react";

const solarButtonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium overflow-hidden rounded-full border-0 bg-[#FF5C00] text-white shadow-[#FF5C00]/45 shadow-lg ring-2 ring-[#FF5C00] inset-shadow-sm inset-shadow-white/80 transition-all duration-150 hover:bg-[#E65000] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 px-3 text-xs gap-1.5 has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 px-4 text-xs gap-1.5 has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-10 px-6 text-sm gap-2 has-[>svg]:px-4.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 px-8 text-base gap-2.5 has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-5",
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
  children,
  disabled,
  ...props
}: SolarBeamButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(solarButtonVariants({ size, className }))}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-2 w-16 rotate-0 rounded-t-full bg-white blur-sm"
      />
      {children}
    </button>
  );
}

export function ButtonSolarBeamSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <SolarBeamButton size="xs">Extra Small</SolarBeamButton>
      <SolarBeamButton size="sm">Small</SolarBeamButton>
      <SolarBeamButton size="default">Default</SolarBeamButton>
      <SolarBeamButton size="lg">Large</SolarBeamButton>
    </div>
  );
}

export function ButtonSolarBeamWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <SolarBeamButton size="xs">
        <Sun />
        <span>Get Started</span>
      </SolarBeamButton>
      <SolarBeamButton size="sm">
        <Flame />
        <span>Get Started</span>
      </SolarBeamButton>
      <SolarBeamButton size="default">
        <span>Get Started Free</span>
        <ArrowRight />
      </SolarBeamButton>
      <SolarBeamButton size="lg">
        <span>Get Started Free</span>
        <ArrowRight />
      </SolarBeamButton>
    </div>
  );
}

export default function ButtonSolarBeamPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <SolarBeamButton>
        <span>Get Started Free</span>
      </SolarBeamButton>
    </div>
  );
}
