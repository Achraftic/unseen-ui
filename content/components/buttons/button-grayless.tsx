/**
 * @title "Grayless Button"
 * @description "Refined neutral button featuring an upper crescent ambient light reflection, subtle ring glow, and 4 engineered sizes."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";

const graylessButtonVariants = cva(
  "relative inset-shadow-xs inset-shadow-neutral-300/70 inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-neutral-500 font-medium text-white shadow-neutral-500/45 shadow-md ring-1 ring-neutral-500 transition-colors duration-150 hover:bg-neutral-600 ease-in-out  focus-visible:ring-1 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface GraylessButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof graylessButtonVariants> {}

export function GraylessButton({
  className,
  size,
  children,
  disabled,
  ...props
}: GraylessButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(graylessButtonVariants({ size, className }))}
      {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[3px] h-4 w-5/6 rotate-0 rounded-full bg-neutral-400/70 mask-b-from-3%"
      />
      {children}
    </button>
  );
}

export function ButtonGraylessSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <GraylessButton size="xs">Extra Small</GraylessButton>
      <GraylessButton size="sm">Small</GraylessButton>
      <GraylessButton size="default">Default</GraylessButton>
      <GraylessButton size="lg">Large</GraylessButton>
    </div>
  );
}

export function ButtonGraylessWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <GraylessButton size="xs">
        <Check />
        <span>Get Started</span>
      </GraylessButton>
      <GraylessButton size="sm">
        <ChevronRight />
        <span>Get Started</span>
      </GraylessButton>
      <GraylessButton size="default">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </GraylessButton>
      <GraylessButton size="lg">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </GraylessButton>
    </div>
  );
}

export default function ButtonGraylessPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <GraylessButton>
        <span>Get Started Free</span>
      </GraylessButton>
    </div>
  );
}
