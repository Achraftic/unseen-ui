import type { BaseSkeletonProps } from "./types";

export function NotFound01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative flex h-[180px] w-full max-w-[240px] flex-col items-center justify-center overflow-hidden rounded-lg border border-border bg-card text-card-foreground p-4">
        {/* Focal round button */}
        <h1 className="font-bold text-3xl text-foreground sm:text-4xl">404</h1>
        {/* Slanted text lines wireframe */}
        <div className="mt-4 flex flex-col gap-1.5 opacity-60">
          <div className="h-2 w-48 rounded-xs bg-foreground/30" />
          <div className="h-2 w-52 rounded-xs bg-foreground/20" />
          <div className="h-2 w-44 rounded-xs bg-foreground/30" />
        </div>
      </div>
    </div>
  );
}

export function NotFound02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex w-full max-w-[230px] flex-col items-center rounded-lg border border-border bg-card text-card-foreground p-5 text-center">
        {/* Search icon container */}
        <div className="mb-3 size-8 rounded-lg border border-border bg-muted" />
        {/* Title & subtitle */}
        <div className="mb-1.5 h-3 w-24 rounded-xs bg-foreground" />
        <div className="mb-1 h-2 w-32 rounded-xs bg-muted-foreground/50" />
        <div className="mb-4 h-2 w-28 rounded-xs bg-muted-foreground/30" />
        {/* Button */}
        <div className="h-6 w-28 rounded-md border border-border bg-muted/30" />
      </div>
    </div>
  );
}

export function NotFound03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative flex h-[180px] w-full max-w-[250px] flex-col justify-between overflow-hidden rounded-lg border border-border bg-card text-card-foreground p-4">
        {/* Background glow & 404 watermark */}
        <div className="absolute top-2 right-3 font-light text-3xl text-foreground/10">404</div>
        <div className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0055FF]/10 blur-xl" />

        {/* Content */}
        <div className="relative z-10 space-y-2">
          <div className="size-4 rounded-xs border border-border bg-foreground/60" />
          <div className="space-y-1">
            <div className="h-2.5 w-36 rounded-xs bg-foreground" />
            <div className="h-2 w-28 rounded-xs bg-muted-foreground/50" />
          </div>
        </div>

        {/* Action buttons */}
        <div className="relative z-10 flex gap-1.5 pt-2">
          <div className="h-5 w-14 rounded-md border border-border bg-muted/40" />
          <div className="h-5 w-20 rounded-md bg-[#0055FF]" />
        </div>
      </div>
    </div>
  );
}

export function NotFound04Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative flex h-[190px] w-full max-w-[260px] flex-col justify-between overflow-hidden rounded-lg border border-border bg-card text-card-foreground p-4">
        <div className="space-y-1">
          <div className="h-3 w-40 rounded-xs bg-foreground" />
          <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/50" />
        </div>
        <div className="my-auto font-bold text-4xl text-foreground/20">404</div>
        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="h-2 w-28 rounded-xs bg-muted-foreground/30" />
          <div className="h-5 w-16 rounded-md bg-primary" />
        </div>
      </div>
    </div>
  );
}

export function NotFoundDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return <NotFound02Skeleton className={className} />;
}
