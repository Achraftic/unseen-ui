/**
 * @title "Grayless Button"
 * @description "Refined neutral button featuring an upper crescent ambient light reflection, subtle ring glow, and shadcn-style size variants."
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const graylessButtonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-neutral-500 font-medium text-white shadow-md ring-1 inset-shadow-xs shadow-neutral-500/45 ring-neutral-500 inset-shadow-neutral-300/70 transition-colors duration-150 ease-in-out hover:bg-neutral-600 focus-visible:ring-1 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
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

export interface GraylessButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof graylessButtonVariants> {}

export function GraylessButton({
  className,
  size,
  children = "Get Started Free",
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

export default GraylessButton;
