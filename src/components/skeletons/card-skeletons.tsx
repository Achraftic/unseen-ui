import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function CardInvertedSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[210px]"
      cardClassName="relative overflow-hidden rounded-lg p-4">
      {/* Ambient background glow hint */}
      <div className="absolute right-0 bottom-0 size-20 rounded-full bg-gradient-to-tl to-transparent blur-xl" />

      {/* Category tag */}
      <div className="h-20 w-full rounded-xs bg-muted-foreground/40" />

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
    </SkeletonLayout>
  );
}

export function CardMasterSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[210px]"
      cardClassName="relative space-y-3 p-4">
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
    </SkeletonLayout>
  );
}

export function CardOrderReceiptSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="space-y-2.5 p-3.5">
      {/* Header: Order ID and Status Pill */}
      <div className="flex items-center justify-between pb-1">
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
      <div className="space-y-1 pt-1">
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
    </SkeletonLayout>
  );
}

export function CardWithHoverSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="relative space-y-2 p-3">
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
      <div className="flex justify-between pt-1">
        <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
        <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
      </div>
    </SkeletonLayout>
  );
}

export function TemplateCard01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="p-0">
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
        <div className="flex items-center justify-between pt-1">
          <div className="size-4 rounded-xs bg-muted" />
          <div className="h-4 w-12 rounded-md bg-primary" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function CardDefaultSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="space-y-2.5 p-3.5">
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-14 rounded-xs bg-foreground" />
        <div className="size-4 rounded-full border border-border bg-muted" />
      </div>
      <div className="space-y-1">
        <div className="h-2 w-full rounded-xs bg-muted-foreground/40" />
        <div className="h-2 w-3/4 rounded-xs bg-muted-foreground/30" />
      </div>
      <div className="flex items-center justify-between pt-1">
        <div className="h-2 w-10 rounded-xs bg-muted-foreground/40" />
        <div className="h-4 w-12 rounded-md bg-foreground" />
      </div>
    </SkeletonLayout>
  );
}

export function CardStat01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        <div className="space-y-2 rounded-md border border-border bg-card p-3 text-card-foreground">
          <div className="flex items-center justify-between">
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/50" />
            <div className="size-3.5 rounded-xs bg-muted" />
          </div>
          <div className="h-4 w-14 rounded-xs bg-foreground" />
          <div className="h-2 w-8 rounded-full bg-success/20" />
        </div>
        <div className="space-y-2 rounded-md border border-border bg-card p-3 text-card-foreground">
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

export function CardServices01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[280px]"
      cardClassName="space-y-2.5 p-3.5 bg-transparent border-0 shadow-none">
      <div className="space-y-1">
        <div className="h-1.5 w-10 rounded bg-muted-foreground/60" />
        <div className="h-3 w-28 rounded-xs bg-foreground" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2 rounded-md border border-border bg-card p-2 text-card-foreground">
          <div className="flex items-center justify-between rounded-lg bg-muted/60 p-1.5">
            <div className="h-2 w-10 rounded-xs bg-foreground/80" />
            <div className="size-4 rounded-full bg-foreground/70" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
          </div>
        </div>
        <div className="space-y-2 rounded-md border border-border bg-card p-2 text-card-foreground">
          <div className="flex items-center justify-between rounded-lg bg-muted/60 p-1.5">
            <div className="h-2 w-12 rounded-xs bg-foreground/80" />
            <div className="size-4 rounded-full bg-foreground/70" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-2/3 rounded-xs bg-muted-foreground/30" />
          </div>
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function CardSpotlightSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-3 p-3.5">
      {/* Category Tag */}
      <div className="h-3 w-16 rounded-xs bg-foreground/80" />

      {/* Title & subtitle */}
      <div className="space-y-1">
        <div className="h-2.5 w-24 rounded-xs bg-foreground" />
        <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
        <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
      </div>

      {/* Image Preview with bottom location badge */}
      <div className="relative h-20 w-full overflow-hidden rounded-lg bg-muted/60">
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-foreground/30 p-1.5">
          <div className="size-2.5 rounded-full bg-foreground/80" />
          <div className="h-2 w-14 rounded-xs bg-foreground/90" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function CardJobSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="space-y-3 p-3.5">
      {/* Top: Icon pill + Bookmark button */}
      <div className="flex items-center justify-between">
        <div className="size-6 rounded-full border border-border bg-muted" />
        <div className="h-4 w-12 rounded-md bg-muted" />
      </div>

      {/* Role and metadata */}
      <div className="space-y-1.5 py-1">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-16 rounded-xs bg-foreground/80" />
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="h-3 w-28 rounded-xs bg-foreground" />
        <div className="flex gap-2 pt-0.5">
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
        </div>
      </div>

      {/* Bottom: Compensation + Apply button */}
      <div className="flex items-center justify-between border-border/50 border-t pt-2">
        <div className="space-y-1">
          <div className="h-2 w-14 rounded-xs bg-foreground" />
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="h-4 w-14 rounded-md bg-foreground" />
      </div>
    </SkeletonLayout>
  );
}

export function CardSocialProfileSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[210px]"
      cardClassName="relative overflow-hidden rounded-lg p-0">
      {/* Cover Banner */}
      <div className="h-12 w-full bg-muted" />

      <div className="space-y-2 p-3 pt-0">
        {/* Avatar and Action buttons */}
        <div className="-mt-4 flex items-end justify-between">
          <div className="size-8 rounded-full border-2 border-card bg-foreground" />
          <div className="flex gap-1">
            <div className="h-4 w-9 rounded-md bg-foreground" />
            <div className="h-4 w-7 rounded-md bg-muted" />
          </div>
        </div>

        {/* User Info */}
        <div className="space-y-1">
          <div className="h-2.5 w-18 rounded-xs bg-foreground" />
          <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
        </div>

        {/* Metrics Bar */}
        <div className="grid grid-cols-3 rounded-lg bg-muted/30 p-1.5 text-center">
          <div className="mx-auto h-2 w-5 rounded-xs bg-foreground/70" />
          <div className="mx-auto h-2 w-6 rounded-xs bg-foreground/70" />
          <div className="mx-auto h-2 w-5 rounded-xs bg-foreground/70" />
        </div>

        {/* Highlights Row */}
        <div className="flex justify-between gap-1 pt-0.5">
          <div className="size-5 rounded-full bg-muted" />
          <div className="size-5 rounded-full bg-muted" />
          <div className="size-5 rounded-full bg-muted" />
          <div className="size-5 rounded-full bg-muted" />
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-3 gap-1 pt-1">
          <div className="aspect-square rounded-sm bg-muted/60" />
          <div className="aspect-square rounded-sm bg-muted/60" />
          <div className="aspect-square rounded-sm bg-muted/60" />
          <div className="aspect-square rounded-sm bg-muted/60" />
          <div className="aspect-square rounded-sm bg-muted/60" />
          <div className="aspect-square rounded-sm bg-muted/60" />
        </div>
      </div>
    </SkeletonLayout>
  );
}
