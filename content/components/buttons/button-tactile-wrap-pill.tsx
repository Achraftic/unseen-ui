/**
 * @title "Tactile Wrap Pill Button"
 * @description "Layered pill button featuring an inner contrast badge, frosted outer container, rotating arrow icon, and 4 engineered sizes."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";

const wrapPillVariants = cva(
  "group inline-flex shrink-0 cursor-pointer items-center rounded-full border border-border/80 bg-card text-card-foreground shadow-foreground/5 shadow-md outline-4 outline-border/20 backdrop-blur-md transition-all duration-300 hover:border-border hover:bg-card hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none",
  {
    variants: {
      size: {
        xs: "p-1 pr-2 gap-1.5",
        sm: "p-1.5 pr-2.5 gap-2",
        default: "p-2 pr-3 gap-2.5",
        lg: "p-2.5 pr-4 gap-3",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const innerBadgeVariants = cva(
  "inset-shadow-primary-foreground/30 inset-shadow-xs flex items-center justify-center rounded-full bg-primary text-primary-foreground tracking-tight font-medium shadow-xs transition-colors",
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

const iconCircleVariants = cva(
  "flex shrink-0 items-center justify-center rounded-full border-2 border-foreground/70 text-card-foreground transition-all duration-300 ease-in-out group-hover:border-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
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
}

export function TactileWrapPillButton({
  className,
  size = "default",
  children,
  icon,
  disabled,
  ...props
}: TactileWrapPillButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(wrapPillVariants({ size, className }))}
      {...props}
    >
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

export function ButtonTactileWrapPillSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <TactileWrapPillButton size="xs">Extra Small</TactileWrapPillButton>
      <TactileWrapPillButton size="sm">Small</TactileWrapPillButton>
      <TactileWrapPillButton size="default">Default</TactileWrapPillButton>
      <TactileWrapPillButton size="lg">Large</TactileWrapPillButton>
    </div>
  );
}

export function ButtonTactileWrapPillWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-6 sm:p-10">
      <TactileWrapPillButton size="xs">Get Started</TactileWrapPillButton>
      <TactileWrapPillButton size="sm">Explore Catalog</TactileWrapPillButton>
      <TactileWrapPillButton size="default">Start Free Trial</TactileWrapPillButton>
      <TactileWrapPillButton size="lg">Browse Components</TactileWrapPillButton>
    </div>
  );
}

export default function ButtonTactileWrapPillPreview() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <TactileWrapPillButton>
        Get Started
      </TactileWrapPillButton>
    </div>
  );
}
