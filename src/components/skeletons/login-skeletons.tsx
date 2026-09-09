import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Login01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[190px] space-y-2.5 rounded-xl border border-border bg-muted/60 p-3.5">
        <div className="h-3 w-12 rounded-xs bg-muted-foreground/45" />
        <div className="space-y-1 pt-1">
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/30" />
          <div className="h-5 w-full rounded-md border border-border bg-card" />
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/30" />
          <div className="h-5 w-full rounded-md border border-border bg-card" />
        </div>
        <div className="h-5 w-full rounded-md bg-foreground mt-1" />
      </div>
    </div>
  );
}

export function LoginGradientSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[190px] text-center space-y-2.5 rounded-2xl border border-border bg-muted/60 p-4">
        {/* Centered avatar logo */}
        <div className="mx-auto size-7 rounded-full bg-foreground flex items-center justify-center">
          <div className="size-2 rounded-full bg-muted" />
        </div>
        <div className="mx-auto h-2.5 w-16 rounded-xs bg-muted-foreground/45" />
        <div className="space-y-1.5 pt-1">
          <div className="h-5 w-full rounded-md border border-border bg-card" />
          <div className="h-5 w-full rounded-md border border-border bg-card" />
        </div>
        {/* Glowing submit button */}
        <div className="h-5 w-full rounded-md bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
      </div>
    </div>
  );
}

export function LoginWithEmailSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex w-full max-w-[220px] rounded-xl border border-border bg-muted/60 overflow-hidden">
        {/* Left side: form */}
        <div className="w-3/5 p-3 space-y-1.5 border-r border-border">
          <div className="h-2.5 w-12 rounded-xs bg-muted-foreground/45" />
          <div className="h-4 w-full rounded-md border border-border bg-card" />
          <div className="h-4 w-full rounded-md bg-foreground" />
          {/* Social icons row */}
          <div className="flex gap-1 pt-0.5">
            <div className="h-3 flex-1 rounded-xs bg-muted" />
            <div className="h-3 flex-1 rounded-xs bg-muted" />
          </div>
        </div>
        {/* Right side: visual panel */}
        <div className="w-2/5 bg-muted/60 flex items-center justify-center p-2">
          <div className="size-6 rounded-full border-2 border-border" />
        </div>
      </div>
    </div>
  );
}

export function LoginDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[190px] space-y-2.5 rounded-xl border border-border bg-muted/60 p-3.5">
        <div className="h-3 w-12 rounded-xs bg-muted-foreground/45" />
        <div className="h-5 w-full rounded-md border border-border bg-card" />
        <div className="h-5 w-full rounded-md border border-border bg-card" />
        <div className="h-5 w-full rounded-md bg-foreground mt-1" />
      </div>
    </div>
  );
}
