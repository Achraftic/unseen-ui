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
      <div className="bg-muted-foreground/40 h-20 w-full rounded-xs" />

      {/* Editorial headline */}
      <div className="mt-4 space-y-1.5 pr-8">
        <div className="bg-foreground h-3.5 w-28 rounded-xs" />
        <div className="bg-foreground/70 h-3.5 w-20 rounded-xs" />
      </div>

      {/* Feature tag pills */}
      <div className="mt-6 flex gap-1.5 pt-1">
        <div className="bg-muted-foreground/30 h-2.5 w-10 rounded-xs" />
        <div className="bg-muted-foreground/30 h-2.5 w-12 rounded-xs" />
        <div className="bg-muted-foreground/30 h-2.5 w-8 rounded-xs" />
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
        <div className="border-border bg-muted-foreground/40 h-4 w-5 rounded-xs border" />
        <div className="flex -space-x-1.5">
          <div className="bg-foreground/60 size-4 rounded-full" />
          <div className="bg-foreground/30 size-4 rounded-full" />
        </div>
      </div>
      {/* Masked Card Number */}
      <div className="flex items-center gap-2 py-1">
        <div className="bg-foreground/70 h-1.5 w-7 rounded-xs" />
        <div className="bg-foreground/70 h-1.5 w-7 rounded-xs" />
        <div className="bg-foreground/70 h-1.5 w-7 rounded-xs" />
        <div className="bg-foreground h-1.5 w-7 rounded-xs" />
      </div>
      {/* Cardholder & Expiry */}
      <div className="flex items-end justify-between pt-1">
        <div className="space-y-1">
          <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
          <div className="bg-foreground/80 h-2 w-16 rounded-xs" />
        </div>
        <div className="bg-foreground/80 h-2 w-8 rounded-xs" />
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
          <div className="bg-foreground h-2.5 w-14 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
        </div>
        <div className="border-border bg-muted h-3 w-10 rounded-full border" />
      </div>

      {/* Itemized list */}
      <div className="space-y-1.5 py-0.5">
        <div className="flex items-center justify-between">
          <div className="bg-foreground/80 h-2 w-20 rounded-xs" />
          <div className="bg-muted-foreground/60 h-2 w-6 rounded-xs" />
        </div>
        <div className="flex items-center justify-between">
          <div className="bg-foreground/80 h-2 w-16 rounded-xs" />
          <div className="bg-muted-foreground/60 h-2 w-6 rounded-xs" />
        </div>
      </div>

      {/* Subtotal & Total */}
      <div className="space-y-1 pt-1">
        <div className="flex items-center justify-between">
          <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-8 rounded-xs" />
        </div>
        <div className="flex items-center justify-between pt-0.5">
          <div className="bg-foreground h-2.5 w-12 rounded-xs" />
          <div className="bg-foreground h-2.5 w-10 rounded-xs font-medium" />
        </div>
      </div>

      {/* Paid via payment method pill */}
      <div className="bg-muted/60 flex items-center gap-1.5 rounded-lg p-1.5">
        <div className="bg-foreground/60 size-3 rounded-xs" />
        <div className="bg-muted-foreground/60 h-1.5 w-18 rounded-xs" />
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
        <div className="bg-foreground text-background h-3.5 w-10 rounded-md" />
        <div className="border-border bg-muted size-4 rounded-full border" />
      </div>

      {/* Main cover space */}
      <div className="bg-muted/40 h-14 w-full rounded-lg" />

      {/* Title and tags */}
      <div className="space-y-1.5">
        <div className="bg-foreground h-2.5 w-24 rounded-xs" />
        <div className="bg-muted-foreground/50 h-2 w-16 rounded-xs" />
        <div className="flex gap-1 pt-0.5">
          <div className="border-border bg-muted h-2 w-8 rounded-xs border" />
          <div className="border-border bg-muted h-2 w-8 rounded-xs border" />
        </div>
      </div>

      {/* Action buttons: Buy + Add to Cart */}
      <div className="flex gap-1.5 pt-1">
        <div className="border-border bg-background h-5 w-10 rounded-md border" />
        <div className="bg-foreground h-5 flex-1 rounded-md" />
      </div>

      {/* Specs footer */}
      <div className="flex justify-between pt-1">
        <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
        <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
      </div>
    </SkeletonLayout>
  );
}

export function TemplateCard01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="p-0">
      <div className="bg-muted/40 p-3">
        <div className="border-border/70 bg-background space-y-1.5 rounded-lg border p-2">
          <div className="bg-foreground h-2 w-12 rounded-xs" />
          <div className="bg-muted-foreground/30 h-1.5 w-full rounded-xs" />
          <div className="bg-muted-foreground/20 h-1.5 w-3/4 rounded-xs" />
        </div>
      </div>
      <div className="space-y-2 p-3">
        <div className="flex items-center justify-between">
          <div className="bg-foreground h-2.5 w-16 rounded-xs" />
          <div className="bg-muted-foreground/40 h-2 w-8 rounded-xs" />
        </div>
        <div className="flex items-center justify-between pt-1">
          <div className="bg-muted size-4 rounded-xs" />
          <div className="bg-primary h-4 w-12 rounded-md" />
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
        <div className="bg-foreground h-2.5 w-14 rounded-xs" />
        <div className="border-border bg-muted size-4 rounded-full border" />
      </div>
      <div className="space-y-1">
        <div className="bg-muted-foreground/40 h-2 w-full rounded-xs" />
        <div className="bg-muted-foreground/30 h-2 w-3/4 rounded-xs" />
      </div>
      <div className="flex items-center justify-between pt-1">
        <div className="bg-muted-foreground/40 h-2 w-10 rounded-xs" />
        <div className="bg-foreground h-4 w-12 rounded-md" />
      </div>
    </SkeletonLayout>
  );
}

export function CardStat01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2">
        <div className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-3">
          <div className="flex items-center justify-between">
            <div className="bg-muted-foreground/50 h-2 w-10 rounded-xs" />
            <div className="bg-muted size-3.5 rounded-xs" />
          </div>
          <div className="bg-foreground h-4 w-14 rounded-xs" />
          <div className="bg-success/20 h-2 w-8 rounded-full" />
        </div>
        <div className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-3">
          <div className="flex items-center justify-between">
            <div className="bg-muted-foreground/50 h-2 w-10 rounded-xs" />
            <div className="bg-muted size-3.5 rounded-xs" />
          </div>
          <div className="bg-foreground h-4 w-14 rounded-xs" />
          <div className="bg-success/20 h-2 w-8 rounded-full" />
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
        <div className="bg-muted-foreground/60 h-1.5 w-10 rounded" />
        <div className="bg-foreground h-3 w-28 rounded-xs" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-2">
          <div className="bg-muted/60 flex items-center justify-between rounded-lg p-1.5">
            <div className="bg-foreground/80 h-2 w-10 rounded-xs" />
            <div className="bg-foreground/70 size-4 rounded-full" />
          </div>
          <div className="space-y-1">
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            <div className="bg-muted-foreground/30 h-1.5 w-3/4 rounded-xs" />
          </div>
        </div>
        <div className="border-border bg-card text-card-foreground space-y-2 rounded-md border p-2">
          <div className="bg-muted/60 flex items-center justify-between rounded-lg p-1.5">
            <div className="bg-foreground/80 h-2 w-12 rounded-xs" />
            <div className="bg-foreground/70 size-4 rounded-full" />
          </div>
          <div className="space-y-1">
            <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            <div className="bg-muted-foreground/30 h-1.5 w-2/3 rounded-xs" />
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
      <div className="bg-foreground/80 h-3 w-16 rounded-xs" />

      {/* Title & subtitle */}
      <div className="space-y-1">
        <div className="bg-foreground h-2.5 w-24 rounded-xs" />
        <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
        <div className="bg-muted-foreground/30 h-1.5 w-4/5 rounded-xs" />
      </div>

      {/* Image Preview with bottom location badge */}
      <div className="bg-muted/60 relative h-20 w-full overflow-hidden rounded-lg">
        <div className="bg-foreground/30 absolute inset-x-0 bottom-0 flex items-center gap-1 p-1.5">
          <div className="bg-foreground/80 size-2.5 rounded-full" />
          <div className="bg-foreground/90 h-2 w-14 rounded-xs" />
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
        <div className="border-border bg-muted size-6 rounded-full border" />
        <div className="bg-muted h-4 w-12 rounded-md" />
      </div>

      {/* Role and metadata */}
      <div className="space-y-1.5 py-1">
        <div className="flex items-center gap-1.5">
          <div className="bg-foreground/80 h-2 w-16 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
        </div>
        <div className="bg-foreground h-3 w-28 rounded-xs" />
        <div className="flex gap-2 pt-0.5">
          <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
        </div>
      </div>

      {/* Bottom: Compensation + Apply button */}
      <div className="border-border/50 flex items-center justify-between border-t pt-2">
        <div className="space-y-1">
          <div className="bg-foreground h-2 w-14 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-12 rounded-xs" />
        </div>
        <div className="bg-foreground h-4 w-14 rounded-md" />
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
      <div className="bg-muted h-12 w-full" />

      <div className="space-y-2 p-3 pt-0">
        {/* Avatar and Action buttons */}
        <div className="-mt-4 flex items-end justify-between">
          <div className="border-card bg-foreground size-8 rounded-full border-2" />
          <div className="flex gap-1">
            <div className="bg-foreground h-4 w-9 rounded-md" />
            <div className="bg-muted h-4 w-7 rounded-md" />
          </div>
        </div>

        {/* User Info */}
        <div className="space-y-1">
          <div className="bg-foreground h-2.5 w-18 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-24 rounded-xs" />
        </div>

        {/* Metrics Bar */}
        <div className="bg-muted/30 grid grid-cols-3 rounded-lg p-1.5 text-center">
          <div className="bg-foreground/70 mx-auto h-2 w-5 rounded-xs" />
          <div className="bg-foreground/70 mx-auto h-2 w-6 rounded-xs" />
          <div className="bg-foreground/70 mx-auto h-2 w-5 rounded-xs" />
        </div>

        {/* Highlights Row */}
        <div className="flex justify-between gap-1 pt-0.5">
          <div className="bg-muted size-5 rounded-full" />
          <div className="bg-muted size-5 rounded-full" />
          <div className="bg-muted size-5 rounded-full" />
          <div className="bg-muted size-5 rounded-full" />
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-3 gap-1 pt-1">
          <div className="bg-muted/60 aspect-square rounded-sm" />
          <div className="bg-muted/60 aspect-square rounded-sm" />
          <div className="bg-muted/60 aspect-square rounded-sm" />
          <div className="bg-muted/60 aspect-square rounded-sm" />
          <div className="bg-muted/60 aspect-square rounded-sm" />
          <div className="bg-muted/60 aspect-square rounded-sm" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ImageFolderSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="relative overflow-visible rounded-none bg-transparent p-0 ring-0">
      <div className="relative mx-auto mt-4 aspect-[320/232] w-[168px]">
        {/* Seamless back folder silhouette */}
        <svg
          viewBox="0 0 320 232"
          fill="none"
          className="text-muted pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true">
          <path
            d="M0 24A24 24 0 0 1 24 0H92C108 0 114 26 134 26H296A24 24 0 0 1 320 50V208A24 24 0 0 1 296 232H24A24 24 0 0 1 0 208Z"
            fill="currentColor"
          />
        </svg>

        {/* Fanned photo cards peeking out */}
        <div className="bg-muted-foreground/30 ring-card absolute bottom-12 left-1/2 h-14 w-16 -translate-x-[58px] -rotate-8 rounded-lg ring-1" />
        <div className="bg-muted-foreground/45 ring-card absolute bottom-14 left-1/2 h-14 w-18 -translate-x-1/2 rounded-lg ring-1" />
        <div className="bg-muted-foreground/30 ring-card absolute bottom-12 left-1/2 h-14 w-16 -translate-x-[6px] rotate-8 rounded-lg ring-1" />

        {/* Frosted front flap */}
        <div className="bg-card/75 absolute inset-x-0 bottom-0 flex h-[67%] flex-col justify-between rounded-[13px] p-3 shadow-xs backdrop-blur-md">
          <div className="flex justify-end">
            <div className="bg-muted h-3.5 w-6 rounded-full" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="bg-foreground h-2.5 w-14 rounded-xs" />
              <div className="bg-muted-foreground/40 h-2 w-3 rounded-xs" />
            </div>
            <div className="bg-foreground size-5 rounded-full" />
          </div>
        </div>
      </div>
    </SkeletonLayout>
  );
}
