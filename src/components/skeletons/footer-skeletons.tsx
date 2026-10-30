import type { BaseSkeletonProps } from "./types";

export function Footer01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground relative w-full max-w-[280px] overflow-hidden rounded-lg border p-4 shadow-xs">
        {/* 3 Column Top Grid */}
        <div className="grid grid-cols-3 gap-3 pb-3">
          {/* Brand */}
          <div className="space-y-1.5">
            <div className="bg-foreground h-2.5 w-14 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            <div className="bg-muted-foreground/30 h-1.5 w-3/4 rounded-xs" />
          </div>

          {/* Links */}
          <div className="space-y-1.5 pl-2">
            <div className="bg-foreground/70 h-2 w-8 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-8 rounded-xs" />
          </div>

          {/* Social / CTA */}
          <div className="space-y-2">
            <div className="bg-foreground/70 h-2 w-10 rounded-xs" />
            <div className="flex gap-1">
              <div className="bg-muted size-3.5 rounded-md" />
              <div className="bg-muted size-3.5 rounded-md" />
              <div className="bg-muted size-3.5 rounded-md" />
            </div>
            <div className="bg-muted h-3.5 w-14 rounded-md" />
          </div>
        </div>

        {/* Large watermark text wireframe */}
        <div className="border-border/40 mt-1 flex justify-center overflow-hidden border-t pt-2">
          <div className="bg-foreground/10 h-4 w-32 rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export function Footer02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground relative w-full max-w-[280px] overflow-hidden rounded-lg border p-4 shadow-xs">
        {/* Large Interactive CTA */}
        <div className="flex items-center gap-2 pb-4">
          <div className="bg-foreground h-4 w-28 rounded-xs" />
          <div className="bg-foreground size-3 rounded-xs" />
        </div>

        {/* 3 Columns */}
        <div className="border-border/40 grid grid-cols-3 gap-3 border-t pt-3">
          <div className="space-y-1.5">
            <div className="bg-muted-foreground/50 h-2 w-10 rounded-xs" />
            <div className="bg-foreground/70 h-1.5 w-12 rounded-xs" />
            <div className="bg-foreground/70 h-1.5 w-10 rounded-xs" />
          </div>
          <div className="space-y-1.5">
            <div className="bg-muted-foreground/50 h-2 w-10 rounded-xs" />
            <div className="bg-foreground/70 h-1.5 w-12 rounded-xs" />
            <div className="bg-foreground/70 h-1.5 w-10 rounded-xs" />
          </div>
          <div className="space-y-1.5">
            <div className="bg-muted-foreground/50 h-2 w-10 rounded-xs" />
            <div className="bg-foreground/70 h-1.5 w-14 rounded-xs" />
            <div className="bg-foreground/70 h-1.5 w-12 rounded-xs" />
          </div>
        </div>

        {/* Meta row */}
        <div className="border-border/40 mt-4 flex items-center justify-between border-t pt-2">
          <div className="bg-muted-foreground/40 h-1.5 w-16 rounded-xs" />
          <div className="bg-foreground/60 h-1.5 w-12 rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export function FooterDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return <Footer01Skeleton className={className} />;
}
