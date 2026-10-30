import type { BaseSkeletonProps } from "./types";

export function VideoDialog01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="bg-card text-card-foreground relative flex aspect-video w-full max-w-[220px] items-center justify-center overflow-hidden rounded-lg shadow-none">
        {/* Subtle media gradient backing */}
        <div className="from-muted/80 to-muted/30 absolute inset-0 bg-gradient-to-br" />
        {/* Centered play button */}
        <div className="bg-foreground text-background relative flex size-9 items-center justify-center rounded-full pl-0.5 shadow-none">
          <svg className="size-4 fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        {/* Bottom-left title and duration */}
        <div className="absolute bottom-2.5 left-3 space-y-1">
          <div className="bg-foreground/80 h-2 w-20 rounded-xs" />
          <div className="bg-muted-foreground/50 h-1.5 w-12 rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export function Features01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[220px] grid-cols-2 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="bg-card text-card-foreground space-y-1.5 rounded-md p-2.5 shadow-none">
            <div className="bg-muted/60 size-4 rounded-md" />
            <div className="bg-foreground h-2 w-14 rounded-xs" />
            <div className="bg-muted-foreground/40 h-1.5 w-16 rounded-xs" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[220px] space-y-2 text-center">
        <div className="bg-foreground mx-auto h-4 w-32 rounded-xs" />
        <div className="bg-muted-foreground/40 mx-auto h-2 w-28 rounded-xs" />
        <div className="flex justify-center gap-1.5 pt-1">
          <div className="bg-foreground h-5 w-14 rounded-md" />
          <div className="border-border bg-card text-card-foreground h-5 w-14 rounded-md border" />
        </div>
        {/* App Frame Peek */}
        <div className="border-border bg-muted/40 mt-1 h-6 w-full rounded-t-lg border-x" />
      </div>
    </div>
  );
}

export function Pricing01Skeleton({ className = "" }: BaseSkeletonProps) {
  const tiers = [
    { pro: false, titleW: "w-10", subW: "w-3/4" },
    { pro: true, titleW: "w-12", subW: "w-4/5" },
    { pro: false, titleW: "w-10", subW: "w-3/4" },
  ];

  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex w-full max-w-[240px] items-stretch gap-1.5">
        {tiers.map((tier, idx) =>
          tier.pro ? (
            <div
              key={idx}
              className="border-primary bg-card text-card-foreground ring-primary/20 relative flex-1 space-y-1.5 rounded-md border p-2 ring-1">
              <div className="flex items-center justify-between">
                <div className="bg-primary h-2 w-8 rounded-xs" />
                <div className="bg-primary/20 h-2 w-5 rounded-full" />
              </div>
              <div className="bg-foreground h-3.5 w-12 rounded-xs" />
              <div className="space-y-1 pt-1">
                <div className="bg-foreground/50 h-1.5 w-full rounded-xs" />
                <div className="bg-foreground/50 h-1.5 w-4/5 rounded-xs" />
              </div>
              <div className="bg-primary mt-1 h-4 w-full rounded-md" />
            </div>
          ) : (
            <div
              key={idx}
              className="border-border bg-card text-card-foreground flex-1 space-y-1.5 rounded-md border p-2">
              <div className="bg-muted-foreground/50 h-2 w-8 rounded-xs" />
              <div className={`h-3 ${tier.titleW} bg-foreground rounded-xs`} />
              <div className="space-y-1 pt-1">
                <div className="bg-muted-foreground/30 h-1.5 w-full rounded-xs" />
                <div className={`h-1.5 ${tier.subW} bg-muted-foreground/30 rounded-xs`} />
              </div>
              <div className="border-border bg-muted/40 mt-1 h-4 w-full rounded-md border" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export function FeatureGrid01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        <div className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-2.5">
          <div className="bg-primary size-5 rounded-md" />
          <div className="bg-foreground h-2.5 w-14 rounded-xs" />
          <div className="bg-muted-foreground/40 h-2 w-16 rounded-xs" />
        </div>
        <div className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-2.5">
          <div className="bg-primary size-5 rounded-md" />
          <div className="bg-foreground h-2.5 w-14 rounded-xs" />
          <div className="bg-muted-foreground/40 h-2 w-16 rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export function Pricing02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      {/* Mini Toggle */}
      <div className="border-border bg-muted/50 mb-2 flex h-4 w-20 items-center justify-center rounded-full border p-0.5">
        <div className="bg-card text-card-foreground h-full w-1/2 rounded-full shadow-xs" />
      </div>

      <div className="flex w-full max-w-[240px] items-stretch gap-1.5">
        {/* Starter */}
        <div className="border-border bg-card text-card-foreground flex-1 space-y-1 rounded-md border p-2">
          <div className="bg-muted-foreground/50 h-2 w-7 rounded-xs" />
          <div className="bg-foreground h-3 w-8 rounded-xs" />
          <div className="border-border bg-muted/40 mt-1 h-3 w-full rounded-md border" />
        </div>
        {/* Pro (Highlighted with Blue) */}
        <div className="bg-card text-card-foreground relative flex-1 space-y-1 rounded-md border border-[#0055FF] p-2 ring-1 ring-[#0055FF]/25">
          <div className="flex items-center justify-between">
            <div className="h-2 w-7 rounded-xs bg-[#0055FF]" />
            <div className="size-1.5 rounded-full bg-[#0055FF]" />
          </div>
          <div className="bg-foreground h-3.5 w-10 rounded-xs" />
          <div className="mt-1 h-3.5 w-full rounded-md bg-[#0055FF]" />
        </div>
        {/* Enterprise */}
        <div className="border-border bg-card text-card-foreground flex-1 space-y-1 rounded-md border p-2">
          <div className="bg-muted-foreground/50 h-2 w-7 rounded-xs" />
          <div className="bg-foreground h-3 w-8 rounded-xs" />
          <div className="border-border bg-muted/40 mt-1 h-3 w-full rounded-md border" />
        </div>
      </div>
    </div>
  );
}

export function TechMarquee01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[240px] space-y-2">
        {/* Top scrolling strip */}
        <div className="flex gap-1.5 overflow-hidden">
          <div className="border-border bg-card text-card-foreground flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-foreground/80 h-2 w-8 rounded-xs" />
          </div>
          <div className="border-border bg-card text-card-foreground flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-foreground/80 h-2 w-9 rounded-xs" />
          </div>
          <div className="border-border bg-card text-card-foreground flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-foreground/80 h-2 w-7 rounded-xs" />
          </div>
        </div>
        {/* Bottom scrolling strip */}
        <div className="flex gap-1.5 overflow-hidden pl-4">
          <div className="border-border bg-card text-card-foreground flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-foreground/80 h-2 w-8 rounded-xs" />
          </div>
          <div className="border-border bg-card text-card-foreground flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-foreground/80 h-2 w-10 rounded-xs" />
          </div>
          <div className="border-border bg-card text-card-foreground flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1">
            <div className="bg-muted size-3 rounded-xs" />
            <div className="bg-foreground/80 h-2 w-6 rounded-xs" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Pricing03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        {/* Starter Pack */}
        <div className="border-border bg-card text-card-foreground space-y-1.5 rounded-md border p-2.5 shadow-xs">
          <div className="bg-foreground/80 h-2 w-12 rounded-xs" />
          <div className="bg-foreground h-4 w-10 rounded-xs" />
          <div className="space-y-1 pt-1">
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            <div className="bg-muted-foreground/30 h-1.5 w-4/5 rounded-xs" />
          </div>
          <div className="bg-secondary h-3 w-full rounded-full" />
        </div>
        {/* Pro Pack */}
        <div className="border-foreground/30 bg-card text-card-foreground ring-foreground/10 space-y-1.5 rounded-md border p-2.5 shadow-xs ring-1">
          <div className="bg-foreground h-2 w-12 rounded-xs" />
          <div className="bg-foreground h-4 w-12 rounded-xs" />
          <div className="space-y-1 pt-1">
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            <div className="bg-muted-foreground/30 h-1.5 w-4/5 rounded-xs" />
          </div>
          <div className="bg-foreground h-3 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function Pricing04Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      {/* Pill switcher skeleton */}
      <div className="border-border bg-muted/50 mb-2 flex h-4 w-20 items-center justify-center rounded-full border p-0.5">
        <div className="bg-card text-card-foreground h-full w-1/2 rounded-full shadow-xs" />
      </div>

      <div className="flex w-full max-w-[240px] items-stretch gap-1.5">
        <div className="border-border bg-card text-card-foreground flex-1 space-y-1 rounded-md border p-2">
          <div className="bg-foreground/70 h-2 w-8 rounded-xs" />
          <div className="bg-foreground h-3 w-7 rounded-xs" />
          <div className="border-border bg-muted/40 mt-1 h-3 w-full rounded-md border" />
        </div>
        <div className="border-foreground bg-card text-card-foreground ring-foreground/20 relative flex-1 space-y-1 rounded-md border p-2 ring-1">
          <div className="flex items-center justify-between">
            <div className="bg-foreground h-2 w-8 rounded-xs" />
            <div className="bg-foreground size-1.5 rounded-full" />
          </div>
          <div className="bg-foreground h-3 w-8 rounded-xs" />
          <div className="bg-foreground mt-1 h-3 w-full rounded-md" />
        </div>
        <div className="border-border bg-card text-card-foreground flex-1 space-y-1 rounded-md border p-2">
          <div className="bg-foreground/70 h-2 w-8 rounded-xs" />
          <div className="bg-foreground h-3 w-7 rounded-xs" />
          <div className="border-border bg-muted/40 mt-1 h-3 w-full rounded-md border" />
        </div>
      </div>
    </div>
  );
}
