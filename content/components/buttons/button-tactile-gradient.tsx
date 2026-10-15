/**
 * @title "Tactile Gradient Button"
 * @description "Deep electric blue button with tactile top inset highlight, downward gradient, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowRight, ChevronRight, Check } from "lucide-react";

const tactileGradientVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center font-medium inset-shadow-[#e9e8e5] inset-shadow-xs border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] text-white shadow-xs transition-all duration-150 hover:bg-[#004BD9] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0055FF] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 px-2.5 text-xs rounded-md gap-1.5 has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 px-3 text-xs rounded-md gap-1.5 has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-9 px-4 text-sm rounded-lg gap-2 has-[>svg]:px-3.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-11 px-6 text-base rounded-lg gap-2.5 has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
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
  children,
  disabled,
  ...props
}: TactileGradientButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(tactileGradientVariants({ size, className }))}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonTactileGradientSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <TactileGradientButton size="xs">Extra Small</TactileGradientButton>
      <TactileGradientButton size="sm">Small</TactileGradientButton>
      <TactileGradientButton size="default">Default</TactileGradientButton>
      <TactileGradientButton size="lg">Large</TactileGradientButton>
    </div>
  );
}

export function ButtonTactileGradientWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <TactileGradientButton size="xs">
        <Check />
        <span>Confirm</span>
      </TactileGradientButton>
      <TactileGradientButton size="sm">
        <Check />
        <span>Confirm</span>
      </TactileGradientButton>
      <TactileGradientButton size="default">
        <span>Primary Action</span>
        <ArrowRight />
      </TactileGradientButton>
      <TactileGradientButton size="lg">
        <span>Primary Action</span>
        <ChevronRight />
      </TactileGradientButton>
    </div>
  );
}

export default function ButtonTactileGradientPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <TactileGradientButton>
        <span>Primary Action</span>
      </TactileGradientButton>
    </div>
  );
}
