import type { BaseSkeletonProps } from "./types";

export function Footer01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[280px] overflow-hidden rounded-lg border border-border bg-card p-4 text-card-foreground shadow-xs">
        {/* 3 Column Top Grid */}
        <div className="grid grid-cols-3 gap-3 pb-3">
          {/* Brand */}
          <div className="space-y-1.5">
            <div className="h-2.5 w-14 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
          </div>

          {/* Links */}
          <div className="space-y-1.5 pl-2">
            <div className="h-2 w-8 rounded-xs bg-foreground/70" />
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
          </div>

          {/* Social / CTA */}
          <div className="space-y-2">
            <div className="h-2 w-10 rounded-xs bg-foreground/70" />
            <div className="flex gap-1">
              <div className="size-3.5 rounded-md bg-muted" />
              <div className="size-3.5 rounded-md bg-muted" />
              <div className="size-3.5 rounded-md bg-muted" />
            </div>
            <div className="h-3.5 w-14 rounded-md bg-muted" />
          </div>
        </div>

        {/* Large watermark text wireframe */}
        <div className="mt-1 flex justify-center overflow-hidden border-border/40 border-t pt-2">
          <div className="h-4 w-32 rounded-xs bg-foreground/10" />
        </div>
      </div>
    </div>
  );
}

export function Footer02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[280px] overflow-hidden rounded-lg border border-border bg-card p-4 text-card-foreground shadow-xs">
        {/* Large Interactive CTA */}
        <div className="flex items-center gap-2 pb-4">
          <div className="h-4 w-28 rounded-xs bg-foreground" />
          <div className="size-3 rounded-xs bg-foreground" />
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-3 gap-3 border-border/40 border-t pt-3">
          <div className="space-y-1.5">
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/50" />
            <div className="h-1.5 w-12 rounded-xs bg-foreground/70" />
            <div className="h-1.5 w-10 rounded-xs bg-foreground/70" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/50" />
            <div className="h-1.5 w-12 rounded-xs bg-foreground/70" />
            <div className="h-1.5 w-10 rounded-xs bg-foreground/70" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/50" />
            <div className="h-1.5 w-14 rounded-xs bg-foreground/70" />
            <div className="h-1.5 w-12 rounded-xs bg-foreground/70" />
          </div>
        </div>

        {/* Meta row */}
        <div className="mt-4 flex items-center justify-between border-border/40 border-t pt-2">
          <div className="h-1.5 w-16 rounded-xs bg-muted-foreground/40" />
          <div className="h-1.5 w-12 rounded-xs bg-foreground/60" />
        </div>
      </div>
    </div>
  );
}

export function FooterDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return <Footer01Skeleton className={className} />;
}
