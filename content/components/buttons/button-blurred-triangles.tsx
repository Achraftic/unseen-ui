/**
 * @title "Blurred Triangles Button"
 * @description "Modern emerald button featuring three concentric nested triangles in shifting tonal shades with ambient optical blur and micro-motion depth."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import {  ArrowUpRight,  } from "lucide-react";

const TRIANGLES_CONFIG = {
  base: "bg-[#059669] hover:bg-[#047857] ring-2 ring-[#10B981] text-white shadow-[#059669]/45 shadow-lg",
  triangles: {
    outer: "#064E3B",
    middle: "#10B981",
    inner: "#75c9a2",
  },
  glow: "bg-[#10B981]/35",
} as const;

const blurredTrianglesButtonVariants = cva(
  "group relative inset-shadow-sm inset-shadow-white inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border-0 font-medium font-serif! transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 active:translate-y-px active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface BlurredTrianglesButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof blurredTrianglesButtonVariants> {}

export function BlurredTrianglesButton({
  className,
  size = "default",
  children,
  disabled,
  ...props
}: BlurredTrianglesButtonProps) {
  const filterId = React.useId();

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(blurredTrianglesButtonVariants({ size }), TRIANGLES_CONFIG.base, className)}
      {...props}>
      {/* Lower Ambient Beam Reflection (Solar Beam Style) */}
    
      {/* Decorative Layer: Ambient Glow & 3 Concentric Blurred Triangles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0  flex select-none items-center justify-center overflow-hidden">
        {/* Soft Radial Ambient Aura */}
        <div
          className={cn(
            "absolute size-24 rounded-full blur-xl transition-opacity duration-300 group-hover:opacity-90",
            TRIANGLES_CONFIG.glow,
          )}
        />

        {/* Ambient Inset Shadow Overlay for Dimensional Edge Depth */}
        <div className="pointer-events-none absolute inset-0 rounded-full [box-shadow:inset_0_0_12px_rgba(0,0,0,0.22)]" />

        {/* 3 Layered Triangles in Different Emerald Shades with Optical Blur */}
        <svg
          viewBox="0 0 100 100"
          className="absolute size-28 -top-4 shrink-0 transition-transform duration-500 ease-out group-hover:scale-110">
          <defs>
            <filter id={`blur-outer-${filterId}`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <filter id={`blur-middle-${filterId}`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id={`blur-inner-${filterId}`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          {/* 1. Outer Triangle: Deep emerald shade, wide ambient blur */}
          <polygon
            points="50,6 94,88 6,88"
            fill={TRIANGLES_CONFIG.triangles.outer}
            filter={`url(#blur-outer-${filterId})`}
            className="origin-center transition-all duration-500 ease-out group-hover:scale-105"
            opacity="0.9"
          />

          {/* 2. Middle Triangle: Radiant medium emerald shade, nested inside */}
          <polygon
            points="50,22 82,82 18,82"
            fill={TRIANGLES_CONFIG.triangles.middle}
            filter={`url(#blur-middle-${filterId})`}
            className="origin-center transition-all duration-500 ease-out group-hover:rotate-6"
            opacity="0.95"
          />

          {/* 3. Inner Triangle: Luminous mint highlight shade, focused blur */}
          <polygon
            points="50,38 70,76 30,76"
            fill={TRIANGLES_CONFIG.triangles.inner}
            filter={`url(#blur-inner-${filterId})`}
            className="origin-center transition-all duration-500 ease-out group-hover:-rotate-6 group-hover:scale-115"
            opacity="1"
          />
        </svg>
      </div>

      {/* Button Content Foreground */}
      <span className="relative z-10 inline-flex items-center gap-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
        {children}
      </span>
    </button>
  );
}

export function ButtonBlurredTrianglesSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <BlurredTrianglesButton size="xs">Extra Small</BlurredTrianglesButton>
      <BlurredTrianglesButton size="sm">Small</BlurredTrianglesButton>
      <BlurredTrianglesButton size="default">Default</BlurredTrianglesButton>
      <BlurredTrianglesButton size="lg">Large</BlurredTrianglesButton>
    </div>
  );
}

export function ButtonBlurredTrianglesWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <BlurredTrianglesButton size="xs">
        <span>Deploy</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
      <BlurredTrianglesButton size="sm">
        <span>Get Started</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
      <BlurredTrianglesButton size="default">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
      <BlurredTrianglesButton size="lg">
        <span>Explore Project</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
    </div>
  );
}

export default function ButtonBlurredTrianglesPreview() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 p-8 sm:p-12">
      <BlurredTrianglesButton size="lg">
        <span>Get Started Free</span>
        <ArrowUpRight className="size-4" />
      </BlurredTrianglesButton>
    
    </div>
  );
}
