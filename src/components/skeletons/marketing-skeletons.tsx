import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function RainbowButton01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative rounded-full p-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
        <div className="flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-background">
          <div className="size-2 rounded-full bg-yellow-400" />
          <div className="h-2.5 w-14 rounded-xs bg-background" />
        </div>
      </div>
    </div>
  );
}

export function Cta01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[230px] rounded-2xl border border-border bg-muted/60 p-4 text-center space-y-2 overflow-hidden">
        <div className="mx-auto h-3 w-16 rounded-full bg-muted" />
        <div className="mx-auto h-3.5 w-28 rounded-xs bg-muted-foreground/45" />
        <div className="mx-auto h-2 w-36 rounded-xs bg-muted-foreground/25" />
        <div className="flex justify-center gap-2 pt-1">
          <div className="h-5 w-12 rounded-md bg-foreground" />
          <div className="h-5 w-12 rounded-md border border-border" />
        </div>
      </div>
    </div>
  );
}

export function VideoDialog01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[210px] aspect-16/9 rounded-xl border border-border bg-muted-foreground/30 flex items-center justify-center overflow-hidden">
        {/* Centered play triangle icon */}
        <div className="size-8 rounded-full bg-card text-foreground flex items-center justify-center pl-0.5">
          <svg className="size-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        {/* Bottom Scrubber */}
        <div className="absolute bottom-1.5 inset-x-2 flex items-center gap-1.5 opacity-60">
          <div className="h-1 flex-1 rounded-full bg-muted-foreground/60" />
          <div className="size-1.5 rounded-full bg-white" />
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
            className="space-y-1.5 rounded-lg border border-border bg-muted/60 p-2"
          >
            <div className="size-4 rounded-md bg-muted-foreground/25" />
            <div className="h-2 w-12 rounded-xs bg-muted-foreground/45" />
            <div className="h-1.5 w-14 rounded-xs bg-muted" />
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
        <div className="mx-auto h-2.5 w-16 rounded-full bg-muted" />
        <div className="mx-auto h-4 w-32 rounded-xs bg-muted-foreground/45" />
        <div className="mx-auto h-2 w-28 rounded-xs bg-muted-foreground/25" />
        <div className="flex justify-center gap-1.5 pt-1">
          <div className="h-5 w-14 rounded-md bg-foreground" />
          <div className="h-5 w-14 rounded-md border border-border" />
        </div>
        {/* Peek of app frame */}
        <div className="h-6 w-full rounded-t-lg border-t border-x border-border bg-muted/40 mt-1" />
      </div>
    </div>
  );
}

export function Pricing01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex gap-1.5 w-full max-w-[230px] items-center">
        {/* Starter Tier */}
        <div className="flex-1 space-y-1.5 rounded-lg border border-border bg-muted/40 p-2">
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/30" />
          <div className="h-3.5 w-10 rounded-xs bg-muted-foreground/45" />
          <div className="h-3.5 w-full rounded-md bg-muted" />
        </div>
        {/* Pro Tier (Elevated) */}
        <div className="flex-1 space-y-1.5 rounded-lg border-2 border-foreground bg-muted/80 p-2 scale-105">
          <div className="flex justify-between items-center">
            <div className="h-2 w-8 rounded-xs bg-muted-foreground/45" />
            <div className="h-2 w-4 rounded-full bg-foreground" />
          </div>
          <div className="h-3.5 w-12 rounded-xs bg-foreground" />
          <div className="h-3.5 w-full rounded-md bg-foreground" />
        </div>
        {/* Enterprise Tier */}
        <div className="flex-1 space-y-1.5 rounded-lg border border-border bg-muted/40 p-2">
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/30" />
          <div className="h-3.5 w-10 rounded-xs bg-muted-foreground/45" />
          <div className="h-3.5 w-full rounded-md bg-muted" />
        </div>
      </div>
    </div>
  );
}

export function Stats01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full grid-cols-3 gap-1.5 max-w-[230px]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="space-y-1.5 rounded-lg border border-border bg-muted/60 p-2"
          >
            <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/30" />
            <div className="h-3.5 w-10 rounded-xs bg-foreground" />
            <div className="h-2 w-7 rounded-full bg-emerald-500/30" />
          </div>
        ))}
      </div>
    </div>
  );
}
