/**
 * @title "Ambient Radiant Button"
 * @description "Radiant trichrome gradient button with violet glow ring, subtle luster, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Crown, ArrowRight, Zap } from "lucide-react";

const ambientRadiantVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium overflow-hidden rounded-lg bg-gradient-to-tr from-white via-[#8347E9] to-white text-white ring-1 ring-[#8347E9] shadow-sm transition-all duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8347E9] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 px-2.5 text-xs rounded-md gap-1.5 has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 px-3 text-xs rounded-md gap-1.5 has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-10 px-4 text-sm rounded-lg gap-2 has-[>svg]:px-3.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 px-6 text-base rounded-lg gap-2.5 has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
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
  children,
  disabled,
  ...props
}: AmbientRadiantButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(ambientRadiantVariants({ size, className }))}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonAmbientRadiantSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <AmbientRadiantButton size="xs">Extra Small</AmbientRadiantButton>
      <AmbientRadiantButton size="sm">Small</AmbientRadiantButton>
      <AmbientRadiantButton size="default">Default</AmbientRadiantButton>
      <AmbientRadiantButton size="lg">Large</AmbientRadiantButton>
    </div>
  );
}

export function ButtonAmbientRadiantWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <AmbientRadiantButton size="xs">
        <Zap />
        <span>Upgrade</span>
      </AmbientRadiantButton>
      <AmbientRadiantButton size="sm">
        <Zap />
        <span>Upgrade</span>
      </AmbientRadiantButton>
      <AmbientRadiantButton size="default">
        <Crown />
        <span>Upgrade Plan</span>
      </AmbientRadiantButton>
      <AmbientRadiantButton size="lg">
        <span>Upgrade Plan</span>
        <ArrowRight />
      </AmbientRadiantButton>
    </div>
  );
}

export default function ButtonAmbientRadiantPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <AmbientRadiantButton>
        <span>Upgrade Plan</span>
      </AmbientRadiantButton>
    </div>
  );
}
