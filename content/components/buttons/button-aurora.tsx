/**
 * @title "Aurora Beam Button"
 * @description "Vibrant violet button featuring a luminous refracting light beam, smooth ring glow, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowRight, Zap } from "lucide-react";

const auroraButtonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium overflow-hidden rounded-full border-0 bg-[#8347E9] text-white shadow-[#8347E9]/50 shadow-lg ring-2 ring-[#8347E9] inset-shadow-sm inset-shadow-white/40 transition-all duration-150 hover:bg-[#7335DB] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8347E9] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface AuroraButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof auroraButtonVariants> {}

export function AuroraButton({
  className,
  size,
  children,
  disabled,
  ...props
}: AuroraButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(auroraButtonVariants({ size, className }))}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-2 w-full rotate-8 bg-white/80 blur-xs"
      />
      {children}
    </button>
  );
}

export function ButtonAuroraSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <AuroraButton size="xs">Extra Small</AuroraButton>
      <AuroraButton size="sm">Small</AuroraButton>
      <AuroraButton size="default">Default</AuroraButton>
      <AuroraButton size="lg">Large</AuroraButton>
    </div>
  );
}

export function ButtonAuroraWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <AuroraButton size="xs">
        <Zap />
        <span>Get Started</span>
      </AuroraButton>
      <AuroraButton size="sm">
        <Zap />
        <span>Get Started</span>
      </AuroraButton>
      <AuroraButton size="default">
        <span>Get Started Free</span>
        <ArrowRight />
      </AuroraButton>
      <AuroraButton size="lg">
        <span>Get Started Free</span>
        <ArrowRight />
      </AuroraButton>
    </div>
  );
}

export default function ButtonAuroraPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <AuroraButton>
        <span>Get Started Free</span>
      </AuroraButton>
    </div>
  );
}
