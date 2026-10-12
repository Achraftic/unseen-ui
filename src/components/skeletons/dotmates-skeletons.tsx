import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function DotmatesCollectionSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[240px]" cardClassName="space-y-3 p-4">
      <div className="flex items-center justify-center py-2">
        <div className="size-16 rounded-full bg-foreground/80" />
      </div>
      <div className="flex justify-center gap-1.5 pt-1">
        <div className="size-3.5 rounded-full bg-muted-foreground/40" />
        <div className="size-3.5 rounded-full bg-muted-foreground/40" />
        <div className="size-3.5 rounded-full bg-muted-foreground/40" />
        <div className="size-3.5 rounded-full bg-muted-foreground/40" />
      </div>
      <div className="mx-auto h-2.5 w-20 rounded-xs bg-muted-foreground/30" />
    </SkeletonLayout>
  );
}

export function DotmateSingleSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-3 p-4">
      <div className="flex items-center justify-center py-2">
        <div className="size-14 rounded-full bg-foreground/80" />
      </div>
      <div className="mx-auto h-2 w-16 rounded-xs bg-muted-foreground/40" />
      <div className="mx-auto h-4 w-24 rounded-md border border-border bg-muted/40" />
    </SkeletonLayout>
  );
}
