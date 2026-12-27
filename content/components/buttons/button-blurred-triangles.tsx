/**
 * @title "Blurred Triangles Button"
 * @description "Emerald button with layered triangle artwork, ambient blur, micro-motion, and shadcn-style size variants."
 * @new
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const TRIANGLES_CONFIG = {
  base: "bg-[#059669] hover:bg-[#047857] ring-2 ring-[#10B981] text-white shadow-[#059669]/45 shadow-lg",
  triangles: {
    outer: "#064E3B",
    middle: "#10B981",
    inner: "#75c9a2",
  },
  glow: "bg-[#10B981]/35",
} as const;

export const blurredTrianglesButtonVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border-0 font-serif! font-medium inset-shadow-sm inset-shadow-white transition-all duration-150 focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-px active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface BlurredTrianglesButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof blurredTrianglesButtonVariants> {}

export function BlurredTrianglesButton({
  className,
  size = "default",
  children = "Get Started Free",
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
      {/* Decorative Layer: Ambient Glow & 3 Concentric Blurred Triangles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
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
          className="absolute -top-4 size-28 shrink-0 transition-transform duration-500 ease-out group-hover:scale-110">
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
            className="origin-center transition-all duration-500 ease-out group-hover:scale-115 group-hover:-rotate-6"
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

export default BlurredTrianglesButton;
