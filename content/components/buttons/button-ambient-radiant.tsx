/**
 * @title "Ambient Radiant Button"
 * @description "Radiant trichrome gradient button with violet glow ring, subtle luster, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Crown, ArrowUpRight, Zap } from "lucide-react";

const ambientRadiantVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gradient-to-tr from-white via-[#8347E9] to-white font-medium text-white shadow-sm ring-1 ring-[#8347E9] transition-all duration-150 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8347E9] focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 gap-1.5 rounded-md px-2.5 text-xs has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 gap-1.5 rounded-md px-3 text-xs has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        default:
          "h-10 gap-2 rounded-lg px-4 text-sm has-[>svg]:px-3.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 gap-2.5 rounded-lg px-6 text-base has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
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
      {...props}>
      {children}
    </button>
  );
}

export function ButtonAmbientRadiantSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <AmbientRadiantButton size="xs">Extra Small</AmbientRadiantButton>
      <AmbientRadiantButton size="sm">Small</AmbientRadiantButton>
      <AmbientRadiantButton size="default">Default</AmbientRadiantButton>
      <AmbientRadiantButton size="lg">Large</AmbientRadiantButton>
    </div>
  );
}

export function ButtonAmbientRadiantWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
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
        <ArrowUpRight />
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
