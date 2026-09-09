import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function RainbowButton01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* Primary Glow Button */}
        <div className="relative rounded-xl p-px bg-gradient-to-r from-primary/40 via-muted-foreground/40 to-primary/40">
          <div className="flex items-center gap-2 rounded-[11px] bg-background px-4 py-2 text-foreground border border-border/50">
            <div className="size-3.5 rounded-xs bg-primary/60" />
            <div className="h-2.5 w-16 rounded-xs bg-foreground" />
          </div>
        </div>
        {/* Secondary Outline Button */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-2">
          <div className="h-2.5 w-14 rounded-xs bg-muted-foreground/60" />
          <svg className="size-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function Cta01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[230px] rounded-2xl border border-border bg-card p-4 text-center space-y-2 overflow-hidden">
        <div className="mx-auto h-2.5 w-14 rounded-full bg-muted border border-border" />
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
      <div className="relative w-full max-w-[220px] aspect-video rounded-2xl border border-border bg-card flex items-center justify-center overflow-hidden">
        {/* Subtle media gradient backing */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted/80 to-muted/30" />
        {/* Centered play button */}
        <div className="relative size-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center pl-0.5 shadow-sm">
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
          <div
            key={i}
            className="space-y-1.5 rounded-xl border border-border bg-card p-2.5"
          >
            <div className="size-4 rounded-md bg-muted border border-border" />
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
      <div className="w-full space-y-2 text-center max-w-[220px]">
        <div className="mx-auto h-2.5 w-16 rounded-full bg-muted border border-border" />
        <div className="mx-auto h-4 w-32 rounded-xs bg-foreground" />
        <div className="mx-auto h-2 w-28 rounded-xs bg-muted-foreground/40" />
        <div className="flex justify-center gap-1.5 pt-1">
          <div className="h-5 w-14 rounded-md bg-foreground" />
          <div className="h-5 w-14 rounded-md border border-border bg-card" />
        </div>
        {/* App Frame Peek */}
        <div className="h-6 w-full rounded-t-lg border-t border-x border-border bg-muted/40 mt-1" />
      </div>
    </div>
  );
}

export function Pricing01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex gap-1.5 w-full max-w-[240px] items-stretch">
        {/* Starter Tier */}
        <div className="flex-1 space-y-1.5 rounded-xl border border-border bg-card p-2">
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/50" />
          <div className="h-3 w-10 rounded-xs bg-foreground" />
          <div className="space-y-1 pt-1 border-t border-border">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/30" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="h-4 w-full rounded-md border border-border bg-muted/40 mt-1" />
        </div>
        {/* Pro Tier (Highlighted) */}
        <div className="relative flex-1 space-y-1.5 rounded-xl border border-primary bg-card p-2 ring-1 ring-primary/20">
          <div className="flex justify-between items-center">
            <div className="h-2 w-8 rounded-xs bg-primary" />
            <div className="h-2 w-5 rounded-full bg-primary/20" />
          </div>
          <div className="h-3.5 w-12 rounded-xs bg-foreground" />
          <div className="space-y-1 pt-1 border-t border-border">
            <div className="h-1.5 w-full rounded-xs bg-foreground/50" />
            <div className="h-1.5 w-4/5 rounded-xs bg-foreground/50" />
          </div>
          <div className="h-4 w-full rounded-md bg-primary mt-1" />
        </div>
        {/* Enterprise Tier */}
        <div className="flex-1 space-y-1.5 rounded-xl border border-border bg-card p-2">
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/50" />
          <div className="h-3 w-10 rounded-xs bg-foreground" />
          <div className="space-y-1 pt-1 border-t border-border">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/30" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="h-4 w-full rounded-md border border-border bg-muted/40 mt-1" />
        </div>
      </div>
    </div>
  );
}

export function Stats01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full grid-cols-2 gap-2 max-w-[230px]">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="space-y-1.5 rounded-xl border border-border bg-card p-2.5"
          >
            <div className="flex justify-between items-center">
              <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/50" />
              <div className="h-2.5 w-6 rounded-full bg-muted border border-border" />
            </div>
            <div className="h-3.5 w-14 rounded-xs bg-foreground font-medium" />
            <div className="h-1.5 w-16 rounded-xs bg-muted-foreground/30" />
          </div>
        ))}
      </div>
    </div>
  );
}
