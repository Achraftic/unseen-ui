import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function CardInvertedSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[210px] rounded-2xl border border-border bg-muted/60 p-4 overflow-hidden">
        {/* Ambient corner glow */}
        <div className="absolute right-0 bottom-0 size-16 rounded-full bg-muted-foreground/20 blur-xl" />
        {/* Top-right inverted circular badge */}
        <div className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-foreground text-background">
          <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </div>
        <div className="h-2 w-14 rounded-xs bg-muted-foreground/25" />
        <div className="mt-3 space-y-1.5 pr-8">
          <div className="h-3.5 w-28 rounded-xs bg-muted-foreground/45" />
          <div className="h-3.5 w-20 rounded-xs bg-muted-foreground/25" />
        </div>
        {/* 3 Tag pills */}
        <div className="mt-5 flex gap-1.5">
          <div className="h-3 w-8 rounded-full bg-muted-foreground/25" />
          <div className="h-3 w-10 rounded-full bg-muted-foreground/25" />
          <div className="h-3 w-7 rounded-full bg-muted-foreground/25" />
        </div>
      </div>
    </div>
  );
}

export function CardMasterSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[210px] rounded-xl border border-border bg-muted/80 p-3.5 space-y-2.5 overflow-hidden">
        {/* Top row: Chip and overlapping Mastercard circles */}
        <div className="flex items-center justify-between">
          <div className="h-4 w-5 rounded-xs bg-muted-foreground/45 border border-border/60" />
          <div className="flex -space-x-1.5">
            <div className="size-4 rounded-full bg-muted-foreground/45 opacity-90" />
            <div className="size-4 rounded-full bg-muted-foreground/60 opacity-80" />
          </div>
        </div>
        {/* Masked Card Number Dots */}
        <div className="flex items-center gap-2 py-1">
          <div className="h-1.5 w-7 rounded-xs bg-muted-foreground/45" />
          <div className="h-1.5 w-7 rounded-xs bg-muted-foreground/45" />
          <div className="h-1.5 w-7 rounded-xs bg-muted-foreground/45" />
          <div className="h-1.5 w-6 rounded-xs bg-muted-foreground/60" />
        </div>
        {/* Cardholder & Expiry */}
        <div className="flex items-end justify-between pt-1">
          <div className="space-y-1">
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/30" />
            <div className="h-2 w-16 rounded-xs bg-muted-foreground/45" />
          </div>
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/45" />
        </div>
      </div>
    </div>
  );
}

export function CardOrderReceiptSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[190px] rounded-xl border border-border bg-muted/70 p-3 space-y-2">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-1.5">
          <div className="h-2.5 w-14 rounded-xs bg-muted-foreground/45" />
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/30" />
        </div>
        {/* Line items */}
        <div className="space-y-1.5 py-0.5">
          <div className="flex justify-between">
            <div className="h-2 w-16 rounded-xs bg-muted-foreground/25" />
            <div className="h-2 w-6 rounded-xs bg-muted-foreground/45" />
          </div>
          <div className="flex justify-between">
            <div className="h-2 w-12 rounded-xs bg-muted-foreground/25" />
            <div className="h-2 w-6 rounded-xs bg-muted-foreground/45" />
          </div>
        </div>
        {/* Perforated divider line */}
        <div className="border-b border-dashed border-border pt-0.5" />
        {/* Total */}
        <div className="flex justify-between items-center pt-0.5">
          <div className="h-2.5 w-8 rounded-xs bg-muted-foreground/45" />
          <div className="h-3 w-10 rounded-xs bg-foreground" />
        </div>
        {/* Barcode line */}
        <div className="flex items-center justify-center gap-0.5 pt-1 opacity-60">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={`h-3 ${i % 3 === 0 ? "w-1" : "w-0.5"} bg-muted-foreground/45`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function CardWithHoverSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[190px] rounded-xl border border-border bg-muted/60 overflow-hidden space-y-2.5 pb-3">
        {/* Top Media / Cover Area */}
        <div className="relative h-18 w-full bg-muted flex items-center justify-center">
          <div className="size-6 rounded-md bg-muted-foreground/25" />
          <div className="absolute top-1.5 right-1.5 h-3 w-8 rounded-full bg-foreground" />
        </div>
        {/* Content & Action */}
        <div className="px-3 space-y-2">
          <div className="space-y-1">
            <div className="h-2.5 w-20 rounded-xs bg-muted-foreground/45" />
            <div className="h-2 w-28 rounded-xs bg-muted-foreground/25" />
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="h-3 w-10 rounded-xs bg-foreground" />
            <div className="h-5 w-12 rounded-md bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CardDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[190px] space-y-2 rounded-xl border border-border bg-muted/60 p-4">
        <div className="h-2.5 w-14 rounded-xs bg-muted-foreground/45" />
        <div className="h-2 w-24 rounded-xs bg-muted-foreground/25" />
        <div className="h-8 w-full rounded-lg bg-muted/50" />
      </div>
    </div>
  );
}
