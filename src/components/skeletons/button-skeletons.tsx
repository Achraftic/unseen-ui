import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function RainbowButton01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} withCard={false}>
      {/* Single Glow Button */}
      <div className="relative rounded-xl bg-gradient-to-r from-primary via-foreground/40 to-primary p-[1.5px] shadow-sm">
        <div className="flex items-center gap-2.5 rounded-[10px] border border-border bg-card px-5 py-2.5">
          <div className="size-3.5 rounded-xs bg-primary" />
          <div className="h-2.5 w-20 rounded-xs bg-foreground" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ButtonCollection01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} withCard={false}>
      {/* Single Tactile Primary Button */}
      <div className="flex items-center gap-2.5 rounded-lg bg-primary px-5 py-2.5 shadow-sm ring-1 ring-primary/80">
        <div className="size-3.5 rounded-xs bg-primary-foreground/80" />
        <div className="h-2.5 w-20 rounded-xs bg-primary-foreground" />
      </div>
    </SkeletonLayout>
  );
}
