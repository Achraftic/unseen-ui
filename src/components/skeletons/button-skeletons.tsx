import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function ButtonCollection01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} withCard={false}>
      {/* Single Tactile Primary Button */}
      <div className="flex items-center gap-2.5 rounded-lg bg-foreground px-5 py-2.5 shadow-sm">
        <div className="size-3.5 rounded-xs bg-muted" />
        <div className="h-2.5 w-20 rounded-xs bg-muted" />
      </div>
    </SkeletonLayout>
  );
}
