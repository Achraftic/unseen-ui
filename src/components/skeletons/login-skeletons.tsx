import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Login01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[200px] space-y-2.5 rounded-2xl border border-border bg-card p-4 shadow-xs">
        {/* Brand mark & title */}
        <div className="space-y-1">
          <div className="size-5 rounded-md bg-foreground" />
          <div className="h-3 w-16 rounded-xs bg-foreground" />
          <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
        </div>

        {/* Inputs */}
        <div className="space-y-2 pt-1">
          <div className="space-y-1">
            <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
            <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/40" />
            <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
          </div>
        </div>

        {/* Submit */}
        <div className="h-5 w-full rounded-md bg-foreground mt-1" />
      </div>
    </div>
  );
}

export function LoginGradientSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="relative w-full max-w-[200px] text-center space-y-2.5 rounded-2xl border border-border bg-card p-4 overflow-hidden shadow-xs">
        {/* Ambient lighting glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-24 rounded-full bg-primary/15 blur-2xl pointer-events-none" />

        {/* Centered logo */}
        <div className="relative mx-auto size-7 rounded-full bg-foreground flex items-center justify-center text-background">
          <div className="size-2 rounded-xs bg-background" />
        </div>

        {/* Headline & Subtitle */}
        <div className="relative space-y-1">
          <div className="mx-auto h-3 w-20 rounded-xs bg-foreground" />
          <div className="mx-auto h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
        </div>

        {/* Input fields */}
        <div className="relative space-y-1.5 pt-1">
          <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
          <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
          {/* Remember me row */}
          <div className="flex items-center gap-1.5 pt-0.5">
            <div className="size-2.5 rounded-xs border border-border bg-muted/30" />
            <div className="h-1.5 w-14 rounded-xs bg-muted-foreground/40" />
          </div>
        </div>

        {/* Action button */}
        <div className="relative h-5 w-full rounded-md bg-foreground" />
      </div>
    </div>
  );
}

export function LoginWithEmailSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex w-full max-w-[240px] rounded-2xl border border-border bg-card overflow-hidden shadow-xs">
        {/* Left column: form */}
        <div className="w-3/5 p-3 space-y-2 border-r border-border">
          <div className="size-4 rounded-xs bg-foreground" />
          <div className="space-y-0.5">
            <div className="h-2.5 w-16 rounded-xs bg-foreground" />
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="h-4 w-full rounded-md border border-border bg-muted/20" />
            <div className="h-4 w-full rounded-md bg-foreground" />
            {/* Or continue with divider */}
            <div className="flex items-center gap-1 py-0.5">
              <div className="h-px flex-1 bg-border" />
              <div className="h-1 w-4 rounded-xs bg-muted-foreground/30" />
              <div className="h-px flex-1 bg-border" />
            </div>
            {/* Google button */}
            <div className="flex items-center justify-center gap-1 h-4 w-full rounded-md border border-border bg-muted/20">
              <div className="size-2 rounded-xs bg-muted-foreground/50" />
              <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/50" />
            </div>
          </div>
        </div>
        {/* Right column: photography with quote overlay */}
        <div className="relative w-2/5 bg-muted/50 flex flex-col justify-end p-2 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
          <div className="relative space-y-1">
            <div className="h-1.5 w-full rounded-xs bg-foreground/60" />
            <div className="h-1.5 w-3/4 rounded-xs bg-foreground/60" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginDefaultSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[200px] space-y-2.5 rounded-2xl border border-border bg-card p-4 shadow-xs">
        <div className="h-3 w-14 rounded-xs bg-foreground" />
        <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
        <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
        <div className="h-5 w-full rounded-md bg-foreground mt-1" />
      </div>
    </div>
  );
}
