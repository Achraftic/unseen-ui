import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Chat01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-between p-6 ${className}`}>
      <div className="w-full max-w-[210px] mx-auto space-y-2 rounded-xl border border-border bg-muted/60 p-3">
        {/* Message 1 (left) */}
        <div className="flex items-start gap-1.5">
          <div className="size-3.5 rounded-full bg-muted-foreground/25 shrink-0 mt-0.5" />
          <div className="h-5 w-24 rounded-lg rounded-tl-xs bg-muted" />
        </div>
        {/* Message 2 (right) */}
        <div className="flex justify-end">
          <div className="h-5 w-28 rounded-lg rounded-tr-xs bg-foreground" />
        </div>
        {/* Message 3 (left) */}
        <div className="flex items-start gap-1.5">
          <div className="size-3.5 rounded-full bg-muted-foreground/25 shrink-0 mt-0.5" />
          <div className="h-4 w-18 rounded-lg rounded-tl-xs bg-muted" />
        </div>
        {/* Bottom Input */}
        <div className="mt-2 flex items-center justify-between rounded-md border border-border bg-card px-2 py-1">
          <div className="h-2 w-14 rounded-xs bg-muted-foreground/25" />
          <div className="size-3 rounded-full bg-foreground" />
        </div>
      </div>
    </div>
  );
}

export function Chat02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[220px] rounded-2xl border border-border bg-muted/80 p-3 space-y-2.5">
        {/* Prompt input row */}
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <div className="size-3 rounded-full bg-muted-foreground/45" />
            <div className="h-2 w-20 rounded-xs bg-muted-foreground/25" />
          </div>
          <div className="size-4 rounded-lg bg-foreground" />
        </div>
        {/* Model chip & Quick pills */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex gap-1">
            <div className="h-3.5 w-10 rounded-full bg-muted" />
            <div className="h-3.5 w-12 rounded-full bg-muted" />
          </div>
          <div className="h-3 w-8 rounded-xs bg-muted-foreground/45" />
        </div>
      </div>
    </div>
  );
}

export function PromptInput01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[220px] rounded-xl border border-border bg-muted/60 p-3 space-y-2.5">
        {/* Textarea wireframe */}
        <div className="rounded-lg border border-border bg-card p-2 space-y-1">
          <div className="h-2 w-24 rounded-xs bg-muted-foreground/25" />
          <div className="h-2 w-16 rounded-xs bg-muted" />
        </div>
        {/* 3 Prompt suggestion cards */}
        <div className="grid grid-cols-3 gap-1">
          <div className="h-6 rounded-md border border-border bg-muted/40 p-1" />
          <div className="h-6 rounded-md border border-border bg-muted/40 p-1" />
          <div className="h-6 rounded-md border border-border bg-muted/40 p-1" />
        </div>
        {/* Bottom action row */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/25" />
          <div className="h-4 w-10 rounded-md bg-foreground" />
        </div>
      </div>
    </div>
  );
}

export function ChatDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-between p-6 ${className}`}>
      <div className="w-full max-w-[210px] mx-auto space-y-2 rounded-xl border border-border bg-muted/60 p-3">
        <div className="h-4 w-24 rounded-full bg-muted" />
        <div className="ml-auto h-4 w-28 rounded-full bg-foreground/80" />
        <div className="mt-2 h-5 w-full rounded-md border border-border bg-card" />
      </div>
    </div>
  );
}
