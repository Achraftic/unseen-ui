import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Chat01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-between p-6 ${className}`}>
      <div className="w-full max-w-[210px] mx-auto space-y-2.5 rounded-2xl border border-border bg-card p-3 shadow-xs">
        {/* Message 1 (assistant left) */}
        <div className="flex items-start gap-1.5">
          <div className="size-3.5 rounded-full bg-muted border border-border shrink-0 mt-0.5" />
          <div className="space-y-1 rounded-xl rounded-tl-xs bg-muted/60 p-1.5">
            <div className="h-2 w-20 rounded-xs bg-foreground/80" />
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/40" />
          </div>
        </div>
        {/* Message 2 (user right) */}
        <div className="flex justify-end">
          <div className="rounded-xl rounded-tr-xs bg-foreground p-1.5 text-background">
            <div className="h-2 w-22 rounded-xs bg-background" />
          </div>
        </div>
        {/* Message 3 (assistant left) */}
        <div className="flex items-start gap-1.5">
          <div className="size-3.5 rounded-full bg-muted border border-border shrink-0 mt-0.5" />
          <div className="space-y-1 rounded-xl rounded-tl-xs bg-muted/60 p-1.5">
            <div className="h-2 w-16 rounded-xs bg-foreground/80" />
          </div>
        </div>
        {/* Bottom input */}
        <div className="mt-2 flex items-center justify-between rounded-xl border border-border bg-muted/30 px-2 py-1.5">
          <div className="h-2 w-16 rounded-xs bg-muted-foreground/40" />
          <div className="size-3 rounded-full bg-foreground" />
        </div>
      </div>
    </div>
  );
}

export function Chat02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[220px] rounded-2xl border border-border bg-card p-3 space-y-2.5 shadow-xs">
        {/* Prompt input row */}
        <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 px-2.5 py-2">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-muted-foreground/50" />
            <div className="h-2 w-20 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="size-4 rounded-md bg-foreground" />
        </div>
        {/* Model chips & tools */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex gap-1">
            <div className="h-3 w-10 rounded-full bg-muted border border-border" />
            <div className="h-3 w-12 rounded-full bg-muted border border-border" />
          </div>
          <div className="h-2.5 w-8 rounded-xs bg-muted-foreground/40" />
        </div>
      </div>
    </div>
  );
}

export function PromptInput01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[220px] rounded-2xl border border-border bg-card p-3 space-y-2 shadow-xs">
        {/* Headline banner */}
        <div className="rounded-xl border border-border bg-muted/30 p-2">
          <div className="h-2.5 w-24 rounded-xs bg-foreground" />
        </div>

        {/* Textarea wireframe with toolbar */}
        <div className="rounded-xl border border-border bg-muted/20 p-2 space-y-2">
          <div className="h-2 w-28 rounded-xs bg-muted-foreground/40" />
          <div className="flex items-center justify-between pt-1 border-t border-border">
            <div className="flex gap-1">
              <div className="h-3 w-8 rounded-md bg-muted border border-border" />
              <div className="h-3 w-8 rounded-md bg-muted border border-border" />
            </div>
            <div className="size-3.5 rounded-full bg-foreground" />
          </div>
        </div>

        {/* Suggestion item rows */}
        <div className="space-y-1 pt-0.5">
          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-1.5">
            <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/50" />
            <div className="size-2 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-1.5">
            <div className="h-1.5 w-20 rounded-xs bg-muted-foreground/50" />
            <div className="size-2 rounded-xs bg-muted-foreground/30" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-between p-6 ${className}`}>
      <div className="w-full max-w-[210px] mx-auto space-y-2.5 rounded-2xl border border-border bg-card p-3 shadow-xs">
        <div className="h-3.5 w-20 rounded-xl rounded-tl-xs bg-muted border border-border" />
        <div className="ml-auto h-3.5 w-24 rounded-xl rounded-tr-xs bg-foreground" />
        <div className="mt-2 h-5 w-full rounded-xl border border-border bg-muted/30" />
      </div>
    </div>
  );
}
