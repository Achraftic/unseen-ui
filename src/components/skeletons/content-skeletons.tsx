import type { BaseSkeletonProps } from "./types";

export function Faq01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2.5">
        {/* Left side: Intro Card */}
        <div className="flex flex-col justify-between space-y-2 rounded-md border border-border bg-card p-2.5 text-card-foreground">
          <div className="space-y-1">
            <div className="h-1.5 w-10 rounded-xs bg-primary/70" />
            <div className="h-3 w-16 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="pt-2">
            <div className="h-3.5 w-full rounded-md border border-border bg-muted/40" />
          </div>
        </div>

        {/* Right side: Accordion list */}
        <div className="space-y-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={`rounded-md border border-border bg-card p-2 text-card-foreground ${
                i === 0 ? "border-primary/40 bg-accent/20" : ""
              }`}>
              <div className="flex items-center justify-between">
                <div className="h-2 w-14 rounded-xs bg-foreground/80" />
                <div className="size-2 rounded-xs bg-muted-foreground/50" />
              </div>
              {i === 0 && (
                <div className="mt-1.5 space-y-1 pt-1">
                  <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
                  <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Faq02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-12 gap-2.5">
        {/* Left column: Heading & CTA button */}
        <div className="col-span-5 space-y-2">
          <div className="h-1.5 w-10 rounded-xs bg-primary/70" />
          <div className="space-y-1">
            <div className="h-3 w-16 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="mt-2 h-4 w-14 rounded-lg bg-foreground" />
        </div>

        {/* Right column: Question cards with chevron */}
        <div className="col-span-7 space-y-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="space-y-1 rounded-md border border-border bg-card p-2 text-card-foreground">
              <div className="flex items-center justify-between">
                <div className="h-2 w-18 rounded-xs bg-foreground/80" />
                <svg
                  className="size-2.5 text-muted-foreground/60"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              {i === 0 && <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40 pt-0.5" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Faq03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[260px] grid-cols-2 gap-2.5">
        {/* Left column: Editorial Card */}
        <div className="flex flex-col justify-between space-y-2 rounded-md border border-border bg-card p-3 text-card-foreground shadow-xs">
          <div className="space-y-1.5">
            <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/60" />
            <div className="h-3.5 w-20 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="pt-2">
            <div className="h-4 w-16 rounded-lg bg-foreground" />
          </div>
        </div>

        {/* Right column: Rounded Accordion Card */}
        <div className="space-y-1.5 rounded-md border border-border/60 bg-muted/40 p-2.5">
          <div className="mx-auto mb-1 h-2 w-20 rounded-xs bg-foreground/70" />
          <div className="space-y-1.5">
            <div className="space-y-1.5 rounded-md border border-border/70 bg-card/90 p-2">
              <div className="flex items-center justify-between">
                <div className="h-2 w-20 rounded-xs bg-foreground/80" />
                <div className="size-2 rounded-full bg-foreground/60" />
              </div>
              <div className="space-y-1 pt-1">
                <div className="h-1.5 w-full rounded-xs bg-muted-foreground/35" />
                <div className="h-1.5 w-3/5 rounded-xs bg-muted-foreground/25" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-md border border-border/50 bg-card/60 p-2">
              <div className="h-2 w-16 rounded-xs bg-foreground/70" />
              <div className="size-2 rounded-full bg-muted-foreground/40" />
            </div>
            <div className="flex items-center justify-between rounded-md border border-border/50 bg-card/60 p-2">
              <div className="h-2 w-14 rounded-xs bg-foreground/70" />
              <div className="size-2 rounded-full bg-muted-foreground/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TableProductsSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-center p-6 ${className}`}>
      <div className="mx-auto w-full max-w-[280px] space-y-2.5 rounded-xl bg-card p-3.5 text-card-foreground shadow-none">
        {/* Table title & badge */}
        <div className="flex items-center justify-between pb-1">
          <div className="space-y-1">
            <div className="h-2.5 w-24 rounded-xs bg-foreground" />
            <div className="h-1.5 w-32 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="h-3.5 w-12 rounded-md bg-muted" />
        </div>

        {/* Search bar & filter pills */}
        <div className="flex items-center gap-1.5">
          <div className="h-4 flex-1 rounded-md bg-muted/60" />
          <div className="h-4 w-10 rounded-md bg-muted/40" />
        </div>

        {/* Header row */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="size-2 rounded-xs bg-muted" />
            <div className="h-1.5 w-14 rounded-xs bg-muted-foreground/50" />
          </div>
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/50" />
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/50 text-right" />
        </div>

        {/* Body rows */}
        <div className="space-y-2 pt-0.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-xs bg-muted" />
                <div className="size-4 rounded-md bg-muted/60" />
                <div className="space-y-0.5">
                  <div className="h-1.5 w-14 rounded-xs bg-foreground/80" />
                  <div className="h-1 w-8 rounded-xs bg-muted-foreground/40" />
                </div>
              </div>
              <div className="h-2.5 w-10 rounded-full bg-muted/40" />
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/50 text-right" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Table01Skeleton = TableProductsSkeleton;

export function TableCrmSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-center p-6 ${className}`}>
      <div className="mx-auto w-full max-w-[280px] space-y-2 rounded-xl bg-card p-3.5 text-card-foreground shadow-none">
        {/* Toolbar skeleton */}
        <div className="flex items-center justify-between pb-1">
          <div className="space-y-0.5">
            <div className="h-2.5 w-20 rounded-xs bg-foreground" />
            <div className="h-1.5 w-28 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="flex gap-1">
            <div className="h-4 w-10 rounded-md bg-muted" />
            <div className="h-4 w-10 rounded-md bg-muted" />
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <div className="h-3.5 flex-1 rounded-md bg-muted" />
          <div className="h-3.5 w-8 rounded-md bg-muted" />
        </div>

        {/* Header row */}
        <div className="flex items-center justify-between border-b border-border/40 py-1 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="size-2 rounded-xs bg-muted" />
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/60" />
          </div>
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/60" />
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/60" />
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/60 text-right" />
        </div>

        {/* Body rows */}
        <div className="space-y-1.5 pt-0.5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-xs bg-muted" />
                <div className="size-3.5 rounded-full bg-muted" />
                <div className="space-y-0.5">
                  <div className="h-1.5 w-12 rounded-xs bg-foreground/80" />
                  <div className="h-1 w-8 rounded-xs bg-muted-foreground/40" />
                </div>
              </div>
              <div className="h-2 w-8 rounded-full bg-muted" />
              <div className="h-1.5 w-7 rounded-xs bg-foreground/80" />
            </div>
          ))}
        </div>

        {/* Footer pagination */}
        <div className="flex items-center justify-between border-t border-border/40 pt-1.5">
          <div className="h-1.5 w-16 rounded-xs bg-muted-foreground/40" />
          <div className="flex gap-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="size-3 rounded-xs bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Team01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="space-y-1.5 rounded-md border border-border bg-card p-2.5 text-card-foreground">
            <div className="aspect-square w-full rounded-md bg-muted/60" />
            <div className="h-2 w-14 rounded-xs bg-foreground/80" />
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="space-y-2 rounded-md border border-border bg-card p-2.5 text-card-foreground shadow-xs">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, star) => (
                <div key={star} className="size-1.5 rounded-full bg-amber-400/80" />
              ))}
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-xs bg-muted-foreground/50" />
              <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
            </div>
            <div className="flex items-center gap-1 pt-1">
              <div className="size-3 rounded-full border border-border bg-muted" />
              <div className="h-1.5 w-8 rounded-xs bg-foreground/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[250px] space-y-3 rounded-lg border border-border bg-card p-3 text-card-foreground shadow-xs">
        <div className="flex items-center justify-between border-border/60 border-b pb-1">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, star) => (
              <div key={star} className="size-1.5 rounded-full bg-amber-400/80" />
            ))}
          </div>
          <div className="flex gap-1">
            <div className="size-3 rounded-full border border-border bg-muted/60" />
            <div className="size-3 rounded-full border border-border bg-muted/60" />
          </div>
        </div>
        <div className="space-y-1.5 pt-1">
          <div className="h-2 w-full rounded-xs bg-foreground/80" />
          <div className="h-2 w-4/5 rounded-xs bg-foreground/80" />
        </div>
        <div className="grid grid-cols-3 gap-1.5 border-border/60 border-t pt-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-1 rounded-lg border border-border/50 bg-muted/40 p-1.5">
              <div className="h-2 w-8 rounded-xs bg-foreground/70" />
              <div className="h-1 w-6 rounded-xs bg-muted-foreground/40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Timeline01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[240px] space-y-3">
        {/* Filter pill chips */}
        <div className="flex justify-center gap-1">
          <div className="h-3.5 w-9 rounded-full bg-foreground" />
          <div className="h-3.5 w-11 rounded-full border border-border bg-card text-card-foreground" />
          <div className="h-3.5 w-12 rounded-full border border-border bg-card text-card-foreground" />
        </div>

        {/* Timeline item list */}
        <div className="relative space-y-2.5 border-border/80 border-l pl-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="relative space-y-1 rounded-md border border-border bg-card p-2 text-card-foreground shadow-xs">
              {/* Node dot on the left line */}
              <div
                className={`absolute top-2 -left-[21px] size-2 rounded-full ring-2 ring-background ${
                  i === 0 ? "bg-[#0055FF]" : "bg-muted-foreground/40"
                }`}
              />
              <div className="flex items-center justify-between gap-1">
                <div className="h-2 w-14 rounded-xs bg-foreground/80" />
                <div className="h-1.5 w-8 rounded-full bg-muted" />
              </div>
              <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/60" />
              <div className="h-1.5 w-full rounded-xs bg-muted-foreground/30" />
              <div className="flex gap-1 pt-1">
                <div className="h-2 w-6 rounded-xs bg-muted" />
                <div className="h-2 w-8 rounded-xs bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Testimonials02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="space-y-1.5 rounded-md border border-border bg-card p-2.5 text-card-foreground shadow-xs">
            <div className="font-serif text-lg text-muted-foreground/30 leading-none">&ldquo;</div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
              <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
            </div>
            <div className="flex items-center gap-1.5 pt-1">
              <div className="size-3.5 rounded-full bg-muted ring-1 ring-border" />
              <div className="space-y-0.5">
                <div className="h-1.5 w-8 rounded-xs bg-foreground/80" />
                <div className="h-1 w-6 rounded-xs bg-muted-foreground/40" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
