/**
 * @title "Tactile Wrap Pill Button"
 * @description "Layered pill button with a contrast badge, frosted container, rotating arrow, and shadcn-style size variants."
 * @new
 */
"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export const wrapPillVariants = cva(
  "group border-border/80 bg-card text-card-foreground shadow-foreground/5 outline-border/20 hover:border-border hover:bg-card focus-visible:ring-ring inline-flex shrink-0 cursor-pointer items-center rounded-full border shadow-md outline-4 backdrop-blur-md transition-all duration-300 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",
  {
    variants: {
      size: {
        xs: "gap-1.5 p-1 pr-2",
        sm: "gap-2 p-1.5 pr-2.5",
        default: "gap-2.5 p-2 pr-3",
        lg: "gap-3 p-2.5 pr-4",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const innerBadgeVariants = cva(
  "inset-shadow-primary-foreground/30 bg-primary text-primary-foreground flex items-center justify-center rounded-full font-medium tracking-tight shadow-xs inset-shadow-xs transition-colors",
  {
    variants: {
      size: {
        xs: "h-6 px-2.5 text-xs",
        sm: "h-7 px-3 text-xs",
        default: "h-9 px-3.5 text-sm",
        lg: "h-11 px-5 text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const iconCircleVariants = cva(
  "border-foreground/70 text-card-foreground group-hover:border-foreground flex shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ease-in-out [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      size: {
        xs: "size-5 [&_svg:not([class*='size-'])]:size-2.5",
        sm: "size-6 [&_svg:not([class*='size-'])]:size-3",
        default: "size-6 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "size-8 [&_svg:not([class*='size-'])]:size-4.5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface TactileWrapPillButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof wrapPillVariants> {
  icon?: React.ReactNode;
  iconOnly?: boolean;
}

export function TactileWrapPillButton({
  className,
  size = "default",
  children = "Primary Action",
  icon,
  iconOnly = false,
  disabled,
  ...props
}: TactileWrapPillButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(wrapPillVariants({ size, className }))}
      {...props}>
      <div className={cn(innerBadgeVariants({ size }))}>
        <span>{children}</span>
      </div>
      <div className={cn(iconCircleVariants({ size }))}>
        {icon ?? (
          <ArrowRight className="transition-transform duration-300 ease-in-out group-hover:rotate-45" />
        )}
      </div>
    </button>
  );
}

export default TactileWrapPillButton;
