import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function DotmatesCollectionSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[240px]" cardClassName="space-y-3 p-4">
      <div className="flex items-center justify-center py-2">
        <div className="bg-foreground/80 size-16 rounded-full" />
      </div>
      <div className="flex justify-center gap-1.5 pt-1">
        <div className="bg-muted-foreground/40 size-3.5 rounded-full" />
        <div className="bg-muted-foreground/40 size-3.5 rounded-full" />
        <div className="bg-muted-foreground/40 size-3.5 rounded-full" />
        <div className="bg-muted-foreground/40 size-3.5 rounded-full" />
      </div>
      <div className="bg-muted-foreground/30 mx-auto h-2.5 w-20 rounded-xs" />
    </SkeletonLayout>
  );
}

export function DotmateSingleSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-3 p-4">
      <div className="flex items-center justify-center py-2">
        <div className="bg-foreground/80 size-14 rounded-full" />
      </div>
      <div className="bg-muted-foreground/40 mx-auto h-2 w-16 rounded-xs" />
      <div className="border-border bg-muted/40 mx-auto h-4 w-24 rounded-md border" />
    </SkeletonLayout>
  );
}
