import type { BaseSkeletonProps } from "./types";

export function Faq01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2.5">
        {/* Left side: Intro Card */}
        <div className="border-border bg-card text-card-foreground flex flex-col justify-between space-y-2 rounded-md border p-2.5">
          <div className="space-y-1">
            <div className="bg-primary/70 h-1.5 w-10 rounded-xs" />
            <div className="bg-foreground h-3 w-16 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
          </div>
          <div className="pt-2">
            <div className="border-border bg-muted/40 h-3.5 w-full rounded-md border" />
          </div>
        </div>

        {/* Right side: Accordion list */}
        <div className="space-y-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={`border-border bg-card text-card-foreground rounded-md border p-2 ${
                i === 0 ? "border-primary/40 bg-accent/20" : ""
              }`}>
              <div className="flex items-center justify-between">
                <div className="bg-foreground/80 h-2 w-14 rounded-xs" />
                <div className="bg-muted-foreground/50 size-2 rounded-xs" />
              </div>
              {i === 0 && (
                <div className="mt-1.5 space-y-1 pt-1">
                  <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
                  <div className="bg-muted-foreground/30 h-1.5 w-4/5 rounded-xs" />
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
          <div className="bg-primary/70 h-1.5 w-10 rounded-xs" />
          <div className="space-y-1">
            <div className="bg-foreground h-3 w-16 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
          </div>
          <div className="bg-foreground mt-2 h-4 w-14 rounded-lg" />
        </div>

        {/* Right column: Question cards with chevron */}
        <div className="col-span-7 space-y-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="border-border bg-card text-card-foreground space-y-1 rounded-md border p-2">
              <div className="flex items-center justify-between">
                <div className="bg-foreground/80 h-2 w-18 rounded-xs" />
                <svg
                  className="text-muted-foreground/60 size-2.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              {i === 0 && <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs pt-0.5" />}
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
        <div className="border-border bg-card text-card-foreground flex flex-col justify-between space-y-2 rounded-md border p-3 shadow-xs">
          <div className="space-y-1.5">
            <div className="bg-muted-foreground/60 h-1.5 w-8 rounded-xs" />
            <div className="bg-foreground h-3.5 w-20 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            <div className="bg-muted-foreground/30 h-1.5 w-3/4 rounded-xs" />
          </div>
          <div className="pt-2">
            <div className="bg-foreground h-4 w-16 rounded-lg" />
          </div>
        </div>

        {/* Right column: Rounded Accordion Card */}
        <div className="border-border/60 bg-muted/40 space-y-1.5 rounded-md border p-2.5">
          <div className="bg-foreground/70 mx-auto mb-1 h-2 w-20 rounded-xs" />
          <div className="space-y-1.5">
            <div className="border-border/70 bg-card/90 space-y-1.5 rounded-md border p-2">
              <div className="flex items-center justify-between">
                <div className="bg-foreground/80 h-2 w-20 rounded-xs" />
                <div className="bg-foreground/60 size-2 rounded-full" />
              </div>
              <div className="space-y-1 pt-1">
                <div className="bg-muted-foreground/35 h-1.5 w-full rounded-xs" />
                <div className="bg-muted-foreground/25 h-1.5 w-3/5 rounded-xs" />
              </div>
            </div>
            <div className="border-border/50 bg-card/60 flex items-center justify-between rounded-md border p-2">
              <div className="bg-foreground/70 h-2 w-16 rounded-xs" />
              <div className="bg-muted-foreground/40 size-2 rounded-full" />
            </div>
            <div className="border-border/50 bg-card/60 flex items-center justify-between rounded-md border p-2">
              <div className="bg-foreground/70 h-2 w-14 rounded-xs" />
              <div className="bg-muted-foreground/40 size-2 rounded-full" />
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
      <div className="bg-card text-card-foreground mx-auto w-full max-w-[280px] space-y-2.5 rounded-xl p-3.5 shadow-none">
        {/* Table title & badge */}
        <div className="flex items-center justify-between pb-1">
          <div className="space-y-1">
            <div className="bg-foreground h-2.5 w-24 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-32 rounded-xs" />
          </div>
          <div className="bg-muted h-3.5 w-12 rounded-md" />
        </div>

        {/* Search bar & filter pills */}
        <div className="flex items-center gap-1.5">
          <div className="bg-muted/60 h-4 flex-1 rounded-md" />
          <div className="bg-muted/40 h-4 w-10 rounded-md" />
        </div>

        {/* Header row */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="bg-muted size-2 rounded-xs" />
            <div className="bg-muted-foreground/50 h-1.5 w-14 rounded-xs" />
          </div>
          <div className="bg-muted-foreground/50 h-1.5 w-10 rounded-xs" />
          <div className="bg-muted-foreground/50 h-1.5 w-8 rounded-xs text-right" />
        </div>

        {/* Body rows */}
        <div className="space-y-2 pt-0.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="bg-muted size-2 rounded-xs" />
                <div className="bg-muted/60 size-4 rounded-md" />
                <div className="space-y-0.5">
                  <div className="bg-foreground/80 h-1.5 w-14 rounded-xs" />
                  <div className="bg-muted-foreground/40 h-1 w-8 rounded-xs" />
                </div>
              </div>
              <div className="bg-muted/40 h-2.5 w-10 rounded-full" />
              <div className="bg-muted-foreground/50 h-1.5 w-8 rounded-xs text-right" />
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
      <div className="bg-card text-card-foreground mx-auto w-full max-w-[280px] space-y-2 rounded-xl p-3.5 shadow-none">
        {/* Toolbar skeleton */}
        <div className="flex items-center justify-between pb-1">
          <div className="space-y-0.5">
            <div className="bg-foreground h-2.5 w-20 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-28 rounded-xs" />
          </div>
          <div className="flex gap-1">
            <div className="bg-muted h-4 w-10 rounded-md" />
            <div className="bg-muted h-4 w-10 rounded-md" />
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <div className="bg-muted h-3.5 flex-1 rounded-md" />
          <div className="bg-muted h-3.5 w-8 rounded-md" />
        </div>

        {/* Header row */}
        <div className="border-border/40 flex items-center justify-between border-b py-1 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="bg-muted size-2 rounded-xs" />
            <div className="bg-muted-foreground/60 h-1.5 w-12 rounded-xs" />
          </div>
          <div className="bg-muted-foreground/60 h-1.5 w-10 rounded-xs" />
          <div className="bg-muted-foreground/60 h-1.5 w-8 rounded-xs" />
          <div className="bg-muted-foreground/60 h-1.5 w-10 rounded-xs text-right" />
        </div>

        {/* Body rows */}
        <div className="space-y-1.5 pt-0.5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="bg-muted size-2 rounded-xs" />
                <div className="bg-muted size-3.5 rounded-full" />
                <div className="space-y-0.5">
                  <div className="bg-foreground/80 h-1.5 w-12 rounded-xs" />
                  <div className="bg-muted-foreground/40 h-1 w-8 rounded-xs" />
                </div>
              </div>
              <div className="bg-muted h-2 w-8 rounded-full" />
              <div className="bg-foreground/80 h-1.5 w-7 rounded-xs" />
            </div>
          ))}
        </div>

        {/* Footer pagination */}
        <div className="border-border/40 flex items-center justify-between border-t pt-1.5">
          <div className="bg-muted-foreground/40 h-1.5 w-16 rounded-xs" />
          <div className="flex gap-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-muted size-3 rounded-xs" />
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
            className="border-border bg-card text-card-foreground space-y-1.5 rounded-md border p-2.5">
            <div className="bg-muted/60 aspect-square w-full rounded-md" />
            <div className="bg-foreground/80 h-2 w-14 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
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
            className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-2.5 shadow-xs">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, star) => (
                <div key={star} className="size-1.5 rounded-full bg-amber-400/80" />
              ))}
            </div>
            <div className="space-y-1">
              <div className="bg-muted-foreground/50 h-1.5 w-full rounded-xs" />
              <div className="bg-muted-foreground/30 h-1.5 w-3/4 rounded-xs" />
            </div>
            <div className="flex items-center gap-1 pt-1">
              <div className="border-border bg-muted size-3 rounded-full border" />
              <div className="bg-foreground/80 h-1.5 w-8 rounded-xs" />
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
      <div className="border-border bg-card text-card-foreground w-full max-w-[250px] space-y-3 rounded-lg border p-3 shadow-xs">
        <div className="border-border/60 flex items-center justify-between border-b pb-1">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, star) => (
              <div key={star} className="size-1.5 rounded-full bg-amber-400/80" />
            ))}
          </div>
          <div className="flex gap-1">
            <div className="border-border bg-muted/60 size-3 rounded-full border" />
            <div className="border-border bg-muted/60 size-3 rounded-full border" />
          </div>
        </div>
        <div className="space-y-1.5 pt-1">
          <div className="bg-foreground/80 h-2 w-full rounded-xs" />
          <div className="bg-foreground/80 h-2 w-4/5 rounded-xs" />
        </div>
        <div className="border-border/60 grid grid-cols-3 gap-1.5 border-t pt-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="border-border/50 bg-muted/40 space-y-1 rounded-lg border p-1.5">
              <div className="bg-foreground/70 h-2 w-8 rounded-xs" />
              <div className="bg-muted-foreground/40 h-1 w-6 rounded-xs" />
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
          <div className="bg-foreground h-3.5 w-9 rounded-full" />
          <div className="border-border bg-card text-card-foreground h-3.5 w-11 rounded-full border" />
          <div className="border-border bg-card text-card-foreground h-3.5 w-12 rounded-full border" />
        </div>

        {/* Timeline item list */}
        <div className="border-border/80 relative space-y-2.5 border-l pl-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="border-border bg-card text-card-foreground relative space-y-1 rounded-md border p-2 shadow-xs">
              {/* Node dot on the left line */}
              <div
                className={`ring-background absolute top-2 -left-[21px] size-2 rounded-full ring-2 ${
                  i === 0 ? "bg-[#0055FF]" : "bg-muted-foreground/40"
                }`}
              />
              <div className="flex items-center justify-between gap-1">
                <div className="bg-foreground/80 h-2 w-14 rounded-xs" />
                <div className="bg-muted h-1.5 w-8 rounded-full" />
              </div>
              <div className="bg-muted-foreground/60 h-1.5 w-10 rounded-xs" />
              <div className="bg-muted-foreground/30 h-1.5 w-full rounded-xs" />
              <div className="flex gap-1 pt-1">
                <div className="bg-muted h-2 w-6 rounded-xs" />
                <div className="bg-muted h-2 w-8 rounded-xs" />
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
            className="border-border bg-card text-card-foreground space-y-1.5 rounded-md border p-2.5 shadow-xs">
            <div className="text-muted-foreground/30 font-serif text-lg leading-none">&ldquo;</div>
            <div className="space-y-1">
              <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
              <div className="bg-muted-foreground/30 h-1.5 w-4/5 rounded-xs" />
            </div>
            <div className="flex items-center gap-1.5 pt-1">
              <div className="bg-muted ring-border size-3.5 rounded-full ring-1" />
              <div className="space-y-0.5">
                <div className="bg-foreground/80 h-1.5 w-8 rounded-xs" />
                <div className="bg-muted-foreground/40 h-1 w-6 rounded-xs" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
