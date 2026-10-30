import type { BaseSkeletonProps } from "./types";

export function NotFound01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground relative flex h-[180px] w-full max-w-[240px] flex-col items-center justify-center overflow-hidden rounded-lg border p-4">
        {/* Focal round button */}
        <h1 className="text-foreground text-3xl font-bold sm:text-4xl">404</h1>
        {/* Slanted text lines wireframe */}
        <div className="mt-4 flex flex-col gap-1.5 opacity-60">
          <div className="bg-foreground/30 h-2 w-48 rounded-xs" />
          <div className="bg-foreground/20 h-2 w-52 rounded-xs" />
          <div className="bg-foreground/30 h-2 w-44 rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export function NotFound02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground flex w-full max-w-[230px] flex-col items-center rounded-lg border p-5 text-center">
        {/* Search icon container */}
        <div className="border-border bg-muted mb-3 size-8 rounded-lg border" />
        {/* Title & subtitle */}
        <div className="bg-foreground mb-1.5 h-3 w-24 rounded-xs" />
        <div className="bg-muted-foreground/50 mb-1 h-2 w-32 rounded-xs" />
        <div className="bg-muted-foreground/30 mb-4 h-2 w-28 rounded-xs" />
        {/* Button */}
        <div className="border-border bg-muted/30 h-6 w-28 rounded-md border" />
      </div>
    </div>
  );
}

export function NotFound03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground relative flex h-[180px] w-full max-w-[250px] flex-col justify-between overflow-hidden rounded-lg border p-4">
        {/* Background glow & 404 watermark */}
        <div className="text-foreground/10 absolute top-2 right-3 text-3xl font-light">404</div>
        <div className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0055FF]/10 blur-xl" />

        {/* Content */}
        <div className="relative z-10 space-y-2">
          <div className="border-border bg-foreground/60 size-4 rounded-xs border" />
          <div className="space-y-1">
            <div className="bg-foreground h-2.5 w-36 rounded-xs" />
            <div className="bg-muted-foreground/50 h-2 w-28 rounded-xs" />
          </div>
        </div>

        {/* Action buttons */}
        <div className="relative z-10 flex gap-1.5 pt-2">
          <div className="border-border bg-muted/40 h-5 w-14 rounded-md border" />
          <div className="h-5 w-20 rounded-md bg-[#0055FF]" />
        </div>
      </div>
    </div>
  );
}

export function NotFound04Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground relative flex h-[190px] w-full max-w-[260px] flex-col justify-between overflow-hidden rounded-lg border p-4">
        <div className="space-y-1">
          <div className="bg-foreground h-3 w-40 rounded-xs" />
          <div className="bg-muted-foreground/50 h-1.5 w-24 rounded-xs" />
        </div>
        <div className="text-foreground/20 my-auto text-4xl font-bold">404</div>
        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="bg-muted-foreground/30 h-2 w-28 rounded-xs" />
          <div className="bg-primary h-5 w-16 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function NotFoundDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return <NotFound02Skeleton className={className} />;
}
