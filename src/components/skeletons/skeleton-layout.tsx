import type * as React from "react";
import { cn } from "@/lib/utils";
import type { BaseSkeletonProps } from "./types";

export interface SkeletonLayoutProps extends BaseSkeletonProps {
  readonly children: React.ReactNode;
  readonly cardClassName?: string;
  readonly maxWidth?: string;
  readonly withCard?: boolean;
}

/**
 * Shared container and card shell for wireframe skeletons.
 * Standardizes aspect-ratio framing, centering, padding, and OKLCH card surfaces.
 */
export function SkeletonLayout({
  children,
  className,
  cardClassName,
  maxWidth = "max-w-[220px]",
  withCard = true,
}: SkeletonLayoutProps) {
  return (
    <div className={cn("flex w-full items-center justify-center p-6", className)}>
      {withCard ? (
        <div
          className={cn(
            "border-border bg-card text-card-foreground w-full overflow-hidden rounded-lg border p-4 shadow-xs",
            maxWidth,
            cardClassName,
          )}>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}

export default SkeletonLayout;
