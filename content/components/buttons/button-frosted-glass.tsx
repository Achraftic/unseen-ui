/**
 * @title "Frosted Glass Button"
 * @description "Modern glassmorphic button with subtle inner sheen, gradient backdrop blur, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Eye, ArrowUpRight, Compass } from "lucide-react";

const frostedGlassVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center font-medium inset-shadow-muted-foreground/35 inset-shadow-sm border border-border/40 bg-gradient-to-l from-muted/50 to-background text-foreground shadow-md backdrop-blur transition-all duration-150 hover:from-muted/70 hover:to-background active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        xs: "h-7 px-3 text-xs rounded-full gap-1.5 has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 px-3.5 text-xs rounded-full gap-1.5 has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-10 px-5 text-sm rounded-full gap-2 has-[>svg]:px-4 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 px-7 text-base rounded-full gap-2.5 has-[>svg]:px-5.5 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface FrostedGlassButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof frostedGlassVariants> {}

export function FrostedGlassButton({
  className,
  size,
  children,
  disabled,
  ...props
}: FrostedGlassButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(frostedGlassVariants({ size, className }))}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonFrostedGlassSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <FrostedGlassButton size="xs">Extra Small</FrostedGlassButton>
      <FrostedGlassButton size="sm">Small</FrostedGlassButton>
      <FrostedGlassButton size="default">Default</FrostedGlassButton>
      <FrostedGlassButton size="lg">Large</FrostedGlassButton>
    </div>
  );
}

export function ButtonFrostedGlassWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <FrostedGlassButton size="xs">
        <Compass />
        <span>Explore</span>
      </FrostedGlassButton>
      <FrostedGlassButton size="sm">
        <Compass />
        <span>Explore</span>
      </FrostedGlassButton>
      <FrostedGlassButton size="default">
        <Eye />
        <span>View Details</span>
      </FrostedGlassButton>
      <FrostedGlassButton size="lg">
        <span>Documentation</span>
        <ArrowUpRight />
      </FrostedGlassButton>
    </div>
  );
}

export default function ButtonFrostedGlassPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <FrostedGlassButton>
        <span>View Details</span>
      </FrostedGlassButton>
    </div>
  );
}
