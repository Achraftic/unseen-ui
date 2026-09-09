import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Sidebar01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex h-32 w-full max-w-[210px] rounded-xl border border-border bg-muted/60 p-2 gap-2">
        {/* Sidebar full panel */}
        <div className="w-20 space-y-1.5 border-r border-border pr-1.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1">
              <div className="size-3 rounded-xs bg-foreground" />
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/45" />
            </div>
            <div className="space-y-1 pt-1">
              <div className="h-2 w-full rounded-xs bg-muted-foreground/25" />
              <div className="h-2 w-full rounded-xs bg-muted" />
              <div className="h-2 w-full rounded-xs bg-muted" />
            </div>
          </div>
          {/* User footer */}
          <div className="flex items-center gap-1 pt-1 border-t border-border">
            <div className="size-2.5 rounded-full bg-muted-foreground/45" />
            <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/25" />
          </div>
        </div>
        {/* Content area placeholder */}
        <div className="flex-1 p-1 space-y-1.5">
          <div className="h-2.5 w-14 rounded-xs bg-muted-foreground/45" />
          <div className="h-10 w-full rounded-md bg-muted/50" />
        </div>
      </div>
    </div>
  );
}

export function SidebarCompactSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex h-32 w-full max-w-[210px] rounded-xl border border-border bg-muted/60 p-2 gap-2">
        {/* Slim Rail (compact) */}
        <div className="w-8 flex flex-col items-center justify-between border-r border-border pr-1 py-0.5">
          <div className="size-4 rounded-md bg-foreground" />
          <div className="space-y-1.5">
            <div className="size-4 rounded-md bg-foreground/80" />
            <div className="size-4 rounded-md bg-muted" />
            <div className="size-4 rounded-md bg-muted" />
          </div>
          <div className="size-3.5 rounded-full bg-muted-foreground/45" />
        </div>
        {/* Main canvas */}
        <div className="flex-1 p-1 space-y-1.5">
          <div className="h-2.5 w-16 rounded-xs bg-muted-foreground/45" />
          <div className="h-10 w-full rounded-md bg-muted/50" />
        </div>
      </div>
    </div>
  );
}

export function Header01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Floating pill navigation bar */}
      <div className="flex w-full max-w-[230px] items-center justify-between rounded-full border border-border bg-muted/80 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="size-3.5 rounded-full bg-foreground" />
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/45" />
        </div>
        <div className="flex gap-2">
          <div className="h-1.5 w-5 rounded-xs bg-muted-foreground/30" />
          <div className="h-1.5 w-5 rounded-xs bg-muted-foreground/30" />
          <div className="h-1.5 w-5 rounded-xs bg-muted-foreground/30" />
        </div>
        <div className="h-4 w-9 rounded-full bg-foreground" />
      </div>
    </div>
  );
}

export function Header02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Edge-to-edge navbar with search */}
      <div className="flex w-full max-w-[230px] items-center justify-between rounded-lg border border-border bg-muted/60 px-2.5 py-1.5">
        <div className="flex items-center gap-1">
          <div className="size-3 rounded-xs bg-foreground" />
          <div className="h-2 w-7 rounded-xs bg-muted-foreground/45" />
        </div>
        {/* Search bar with shortcut pill */}
        <div className="flex items-center gap-1 rounded-md border border-border bg-card px-1.5 py-0.5">
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/25" />
          <div className="h-2.5 w-4 rounded-xs bg-muted" />
        </div>
        <div className="size-4 rounded-full bg-muted-foreground/25" />
      </div>
    </div>
  );
}
