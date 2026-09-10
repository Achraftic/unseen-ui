import type { BaseSkeletonProps } from "./types";

export function CardInvertedSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[210px] overflow-hidden rounded-3xl border border-border bg-card p-4">
        {/* Ambient background glow hint */}
        <div className="absolute right-0 bottom-0 size-20 rounded-full bg-gradient-to-tl from-[#0055FF]/40 to-transparent blur-xl" />

        {/* Inverted circular top-right action badge */}
        <div className="absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-[#0055FF] text-white shadow-sm">
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </div>

        {/* Category tag */}
        <div className="h-2 w-16 rounded-xs bg-muted-foreground/40" />

        {/* Editorial headline */}
        <div className="mt-4 space-y-1.5 pr-8">
          <div className="h-3.5 w-28 rounded-xs bg-foreground" />
          <div className="h-3.5 w-20 rounded-xs bg-foreground/70" />
        </div>

        {/* Feature tag pills */}
        <div className="mt-6 flex gap-1.5 pt-1">
          <div className="h-2.5 w-10 rounded-xs bg-muted-foreground/30" />
          <div className="h-2.5 w-12 rounded-xs bg-muted-foreground/30" />
          <div className="h-2.5 w-8 rounded-xs bg-muted-foreground/30" />
        </div>
      </div>
    </div>
  );
}

export function CardMasterSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[210px] space-y-3 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-xs">
        {/* Top row: Chip and overlapping network circles */}
        <div className="flex items-center justify-between">
          <div className="h-4 w-5 rounded-xs border border-border bg-muted-foreground/40" />
          <div className="flex -space-x-1.5">
            <div className="size-4 rounded-full bg-foreground/60" />
            <div className="size-4 rounded-full bg-foreground/30" />
          </div>
        </div>
        {/* Masked Card Number */}
        <div className="flex items-center gap-2 py-1">
          <div className="h-1.5 w-7 rounded-xs bg-foreground/70" />
          <div className="h-1.5 w-7 rounded-xs bg-foreground/70" />
          <div className="h-1.5 w-7 rounded-xs bg-foreground/70" />
          <div className="h-1.5 w-7 rounded-xs bg-foreground" />
        </div>
        {/* Cardholder & Expiry */}
        <div className="flex items-end justify-between pt-1">
          <div className="space-y-1">
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
            <div className="h-2 w-16 rounded-xs bg-foreground/80" />
          </div>
          <div className="h-2 w-8 rounded-xs bg-foreground/80" />
        </div>
      </div>
    </div>
  );
}

export function CardOrderReceiptSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[200px] space-y-2.5 rounded-2xl border border-border bg-card p-3.5">
        {/* Header: Order ID and Status Pill */}
        <div className="flex items-center justify-between border-border border-b pb-2">
          <div className="space-y-0.5">
            <div className="h-2.5 w-14 rounded-xs bg-foreground" />
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="h-3 w-10 rounded-full border border-border bg-muted" />
        </div>

        {/* Itemized list */}
        <div className="space-y-1.5 py-0.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-20 rounded-xs bg-foreground/80" />
            <div className="h-2 w-6 rounded-xs bg-muted-foreground/60" />
          </div>
          <div className="flex items-center justify-between">
            <div className="h-2 w-16 rounded-xs bg-foreground/80" />
            <div className="h-2 w-6 rounded-xs bg-muted-foreground/60" />
          </div>
        </div>

        {/* Subtotal & Total */}
        <div className="space-y-1 border-border border-t pt-1.5">
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="flex items-center justify-between pt-0.5">
            <div className="h-2.5 w-12 rounded-xs bg-foreground" />
            <div className="h-2.5 w-10 rounded-xs bg-foreground font-medium" />
          </div>
        </div>

        {/* Paid via payment method pill */}
        <div className="flex items-center gap-1.5 rounded-lg bg-muted/60 p-1.5">
          <div className="size-3 rounded-xs bg-foreground/60" />
          <div className="h-1.5 w-18 rounded-xs bg-muted-foreground/60" />
        </div>
      </div>
    </div>
  );
}

export function CardWithHoverSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[200px] space-y-2 overflow-hidden rounded-2xl border border-border bg-card p-3">
        {/* Top-left backdrop blur price pill */}
        <div className="flex items-start justify-between">
          <div className="h-3.5 w-10 rounded-md bg-foreground text-background" />
          <div className="size-4 rounded-full border border-border bg-muted" />
        </div>

        {/* Main cover space */}
        <div className="h-14 w-full rounded-lg bg-muted/40" />

        {/* Title and tags */}
        <div className="space-y-1.5">
          <div className="h-2.5 w-24 rounded-xs bg-foreground" />
          <div className="h-2 w-16 rounded-xs bg-muted-foreground/50" />
          <div className="flex gap-1 pt-0.5">
            <div className="h-2 w-8 rounded-xs border border-border bg-muted" />
            <div className="h-2 w-8 rounded-xs border border-border bg-muted" />
          </div>
        </div>

        {/* Action buttons: Buy + Add to Cart */}
        <div className="flex gap-1.5 pt-1">
          <div className="h-5 w-10 rounded-md border border-border bg-background" />
          <div className="h-5 flex-1 rounded-md bg-foreground" />
        </div>

        {/* Specs footer */}
        <div className="flex justify-between border-border border-t pt-1.5">
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
        </div>
      </div>
    </div>
  );
}

export function TemplateCard01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[210px] overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
        <div className="bg-muted/40 p-3">
          <div className="space-y-1.5 rounded-lg border border-border/70 bg-background p-2">
            <div className="h-2 w-12 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/30" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/20" />
          </div>
        </div>
        <div className="space-y-2 p-3">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-16 rounded-xs bg-foreground" />
            <div className="h-2 w-8 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="flex items-center justify-between border-border border-t pt-2">
            <div className="size-4 rounded-xs bg-muted" />
            <div className="h-4 w-12 rounded-md bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CardDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[200px] space-y-2.5 rounded-2xl border border-border bg-card p-3.5">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-14 rounded-xs bg-foreground" />
          <div className="size-4 rounded-full border border-border bg-muted" />
        </div>
        <div className="space-y-1">
          <div className="h-2 w-full rounded-xs bg-muted-foreground/40" />
          <div className="h-2 w-3/4 rounded-xs bg-muted-foreground/30" />
        </div>
        <div className="flex items-center justify-between border-border border-t pt-1">
          <div className="h-2 w-10 rounded-xs bg-muted-foreground/40" />
          <div className="h-4 w-12 rounded-md bg-foreground" />
        </div>
      </div>
    </div>
  );
}
