import type { BaseSkeletonProps } from "./types";

export function Cta01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[230px] space-y-2 overflow-hidden rounded-2xl border border-border bg-card p-4 text-center">
        <div className="mx-auto h-2.5 w-14 rounded-full border border-border bg-muted" />
        <div className="mx-auto h-3.5 w-28 rounded-xs bg-foreground" />
        <div className="mx-auto h-2 w-36 rounded-xs bg-muted-foreground/40" />
        <div className="flex justify-center gap-2 pt-1">
          <div className="h-5 w-14 rounded-md bg-foreground" />
          <div className="h-5 w-14 rounded-md border border-border bg-muted/40" />
        </div>
      </div>
    </div>
  );
}

export function VideoDialog01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative flex aspect-video w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">
        {/* Subtle media gradient backing */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted/80 to-muted/30" />
        {/* Centered play button */}
        <div className="relative flex size-9 items-center justify-center rounded-full bg-primary pl-0.5 text-primary-foreground shadow-sm">
          <svg className="size-4 fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        {/* Bottom-left title and duration */}
        <div className="absolute bottom-2 left-2.5 space-y-1">
          <div className="h-2 w-20 rounded-xs bg-foreground/80" />
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/50" />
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
          <div key={i} className="space-y-1.5 rounded-xl border border-border bg-card p-2.5">
            <div className="size-4 rounded-md border border-border bg-muted" />
            <div className="h-2 w-14 rounded-xs bg-foreground" />
            <div className="h-1.5 w-16 rounded-xs bg-muted-foreground/40" />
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
        <div className="mx-auto h-4 w-32 rounded-xs bg-foreground" />
        <div className="mx-auto h-2 w-28 rounded-xs bg-muted-foreground/40" />
        <div className="flex justify-center gap-1.5 pt-1">
          <div className="h-5 w-14 rounded-md bg-foreground" />
          <div className="h-5 w-14 rounded-md border border-border bg-card" />
        </div>
        {/* App Frame Peek */}
        <div className="mt-1 h-6 w-full rounded-t-lg border-border border-x border-t bg-muted/40" />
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
              className="relative flex-1 space-y-1.5 rounded-xl border border-primary bg-card p-2 ring-1 ring-primary/20">
              <div className="flex items-center justify-between">
                <div className="h-2 w-8 rounded-xs bg-primary" />
                <div className="h-2 w-5 rounded-full bg-primary/20" />
              </div>
              <div className="h-3.5 w-12 rounded-xs bg-foreground" />
              <div className="space-y-1 border-border border-t pt-1">
                <div className="h-1.5 w-full rounded-xs bg-foreground/50" />
                <div className="h-1.5 w-4/5 rounded-xs bg-foreground/50" />
              </div>
              <div className="mt-1 h-4 w-full rounded-md bg-primary" />
            </div>
          ) : (
            <div
              key={idx}
              className="flex-1 space-y-1.5 rounded-xl border border-border bg-card p-2">
              <div className="h-2 w-8 rounded-xs bg-muted-foreground/50" />
              <div className={`h-3 ${tier.titleW} rounded-xs bg-foreground`} />
              <div className="space-y-1 border-border border-t pt-1">
                <div className="h-1.5 w-full rounded-xs bg-muted-foreground/30" />
                <div className={`h-1.5 ${tier.subW} rounded-xs bg-muted-foreground/30`} />
              </div>
              <div className="mt-1 h-4 w-full rounded-md border border-border bg-muted/40" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export function Stats01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[230px] grid-cols-2 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-1.5 rounded-xl border border-border bg-card p-2.5">
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/50" />
              <div className="h-2.5 w-6 rounded-full border border-border bg-muted" />
            </div>
            <div className="h-3.5 w-14 rounded-xs bg-foreground font-medium" />
            <div className="h-1.5 w-16 rounded-xs bg-muted-foreground/30" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkyGlow01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative flex w-full max-w-[240px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-4 text-center">
        <div className="absolute top-0 h-16 w-32 rounded-full bg-primary/20 blur-xl" />
        <div className="mt-2 h-3.5 w-28 rounded-xs bg-foreground" />
        <div className="mt-1 h-2 w-36 rounded-xs bg-muted-foreground/40" />
        <div className="mt-3 flex gap-2">
          <div className="h-4 w-12 rounded-md bg-primary" />
          <div className="h-4 w-12 rounded-md border border-border bg-muted/30" />
        </div>
      </div>
    </div>
  );
}

export function StatCard01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        <div className="space-y-2 rounded-xl border border-border bg-card p-3">
          <div className="flex items-center justify-between">
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/50" />
            <div className="size-3.5 rounded-xs bg-muted" />
          </div>
          <div className="h-4 w-14 rounded-xs bg-foreground" />
          <div className="h-2 w-8 rounded-full bg-success/20" />
        </div>
        <div className="space-y-2 rounded-xl border border-border bg-card p-3">
          <div className="flex items-center justify-between">
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/50" />
            <div className="size-3.5 rounded-xs bg-muted" />
          </div>
          <div className="h-4 w-14 rounded-xs bg-foreground" />
          <div className="h-2 w-8 rounded-full bg-success/20" />
        </div>
      </div>
    </div>
  );
}

export function CtaBanner01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[240px] overflow-hidden rounded-2xl border border-border bg-card p-4 text-center">
        <div className="absolute inset-0 bg-radial from-primary/10 to-transparent" />
        <div className="relative space-y-2">
          <div className="mx-auto h-3 w-28 rounded-xs bg-foreground" />
          <div className="mx-auto h-2 w-36 rounded-xs bg-muted-foreground/40" />
          <div className="mx-auto mt-2 h-5 w-20 rounded-md bg-primary" />
        </div>
      </div>
    </div>
  );
}

export function FeatureGrid01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        <div className="space-y-2 rounded-xl border border-border bg-card p-2.5">
          <div className="size-5 rounded-lg bg-primary" />
          <div className="h-2.5 w-14 rounded-xs bg-foreground" />
          <div className="h-2 w-16 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="space-y-2 rounded-xl border border-border bg-card p-2.5">
          <div className="size-5 rounded-lg bg-primary" />
          <div className="h-2.5 w-14 rounded-xs bg-foreground" />
          <div className="h-2 w-16 rounded-xs bg-muted-foreground/40" />
        </div>
      </div>
    </div>
  );
}

export function Pricing02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      {/* Mini Toggle */}
      <div className="mb-2 flex h-4 w-20 items-center justify-center rounded-full border border-border bg-muted/50 p-0.5">
        <div className="h-full w-1/2 rounded-full bg-card shadow-xs" />
      </div>

      <div className="flex w-full max-w-[240px] items-stretch gap-1.5">
        {/* Starter */}
        <div className="flex-1 space-y-1 rounded-xl border border-border bg-card p-2">
          <div className="h-2 w-7 rounded-xs bg-muted-foreground/50" />
          <div className="h-3 w-8 rounded-xs bg-foreground" />
          <div className="mt-1 h-3 w-full rounded-md border border-border bg-muted/40" />
        </div>
        {/* Pro (Highlighted with Blue) */}
        <div className="relative flex-1 space-y-1 rounded-xl border border-[#0055FF] bg-card p-2 ring-1 ring-[#0055FF]/25">
          <div className="flex items-center justify-between">
            <div className="h-2 w-7 rounded-xs bg-[#0055FF]" />
            <div className="size-1.5 rounded-full bg-[#0055FF]" />
          </div>
          <div className="h-3.5 w-10 rounded-xs bg-foreground" />
          <div className="mt-1 h-3.5 w-full rounded-md bg-[#0055FF]" />
        </div>
        {/* Enterprise */}
        <div className="flex-1 space-y-1 rounded-xl border border-border bg-card p-2">
          <div className="h-2 w-7 rounded-xs bg-muted-foreground/50" />
          <div className="h-3 w-8 rounded-xs bg-foreground" />
          <div className="mt-1 h-3 w-full rounded-md border border-border bg-muted/40" />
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
          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="h-2 w-8 rounded-xs bg-foreground/80" />
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="h-2 w-9 rounded-xs bg-foreground/80" />
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="h-2 w-7 rounded-xs bg-foreground/80" />
          </div>
        </div>
        {/* Bottom scrolling strip */}
        <div className="flex gap-1.5 overflow-hidden pl-4">
          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="h-2 w-8 rounded-xs bg-foreground/80" />
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="h-2 w-10 rounded-xs bg-foreground/80" />
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2 py-1">
            <div className="size-3 rounded-xs bg-muted" />
            <div className="h-2 w-6 rounded-xs bg-foreground/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeatureCards02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="space-y-1.5 rounded-2xl border border-border bg-card p-2 shadow-xs">
            <div className="size-5 rounded-lg bg-muted" />
            <div className="h-2 w-14 rounded-xs bg-foreground/80" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Pricing03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        {/* Starter Pack */}
        <div className="space-y-1.5 rounded-2xl border border-border bg-card p-2.5 shadow-xs">
          <div className="h-2 w-12 rounded-xs bg-foreground/80" />
          <div className="h-4 w-10 rounded-xs bg-foreground" />
          <div className="space-y-1 border-border/60 border-t pt-1">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="h-3 w-full rounded-full bg-secondary" />
        </div>
        {/* Pro Pack */}
        <div className="space-y-1.5 rounded-2xl border border-foreground/30 bg-card p-2.5 shadow-xs ring-1 ring-foreground/10">
          <div className="h-2 w-12 rounded-xs bg-foreground" />
          <div className="h-4 w-12 rounded-xs bg-foreground" />
          <div className="space-y-1 border-border/60 border-t pt-1">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="h-3 w-full rounded-full bg-foreground" />
        </div>
      </div>
    </div>
  );
}
