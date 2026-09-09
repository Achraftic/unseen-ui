import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Faq01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[230px] grid-cols-2 gap-2 rounded-xl border border-border bg-muted/60 p-3">
        {/* Left side: Heading & Support card */}
        <div className="space-y-2 border-r border-border pr-2">
          <div className="h-2.5 w-14 rounded-xs bg-muted-foreground/45" />
          <div className="h-2 w-16 rounded-xs bg-muted-foreground/25" />
          <div className="h-8 rounded-md bg-muted/60 p-1" />
        </div>
        {/* Right side: Accordion rows */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-md border border-border bg-card p-1">
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/30" />
            <div className="size-2 rounded-xs bg-muted-foreground/45" />
          </div>
          <div className="flex items-center justify-between rounded-md border border-border bg-card p-1">
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/30" />
            <div className="size-2 rounded-xs bg-muted-foreground/45" />
          </div>
          <div className="flex items-center justify-between rounded-md border border-border bg-card p-1">
            <div className="h-1.5 w-9 rounded-xs bg-muted-foreground/30" />
            <div className="size-2 rounded-xs bg-muted-foreground/45" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Faq02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[210px] space-y-1.5 rounded-xl border border-border bg-muted/60 p-3">
        <div className="mx-auto h-2.5 w-16 rounded-xs bg-muted-foreground/45 mb-2" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-md border border-border bg-card p-1.5"
          >
            <div className="h-2 w-24 rounded-xs bg-muted-foreground/30" />
            <div className="size-2.5 rounded-full bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactForm01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[210px] space-y-2 rounded-xl border border-border bg-muted/60 p-3">
        <div className="h-2.5 w-16 rounded-xs bg-muted-foreground/45" />
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-4 rounded-md border border-border bg-card" />
          <div className="h-4 rounded-md border border-border bg-card" />
        </div>
        <div className="h-4 w-full rounded-md border border-border bg-card" />
        <div className="h-6 w-full rounded-md border border-border bg-card" />
        <div className="h-5 w-full rounded-md bg-foreground" />
      </div>
    </div>
  );
}

export function Table01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-center p-6 ${className}`}>
      <div className="w-full max-w-[230px] mx-auto space-y-1.5 rounded-xl border border-border bg-muted/60 p-2.5">
        {/* Table search & header */}
        <div className="flex justify-between border-b border-border pb-1.5">
          <div className="h-2 w-10 rounded-xs bg-muted-foreground/45" />
          <div className="h-2 w-14 rounded-xs bg-muted-foreground/45" />
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/45" />
        </div>
        {/* Rows */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between py-0.5">
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/25" />
            <div className="h-2 w-8 rounded-full bg-muted-foreground/25" />
            <div className="h-1.5 w-6 rounded-xs bg-muted-foreground/25" />
          </div>
        ))}
        {/* Pagination footer */}
        <div className="border-t border-border pt-1 flex justify-between">
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/25" />
          <div className="flex gap-1">
            <div className="size-2 rounded-xs bg-muted-foreground/25" />
            <div className="size-2 rounded-xs bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Team01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full grid-cols-3 gap-1.5 max-w-[230px]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center space-y-1.5 rounded-lg border border-border bg-muted/60 p-2 text-center"
          >
            <div className="size-6 rounded-full bg-muted-foreground/25" />
            <div className="h-2 w-10 rounded-xs bg-muted-foreground/45" />
            <div className="h-1.5 w-8 rounded-full bg-muted" />
            <div className="flex gap-1 pt-0.5">
              <div className="size-1.5 rounded-full bg-muted-foreground/25" />
              <div className="size-1.5 rounded-full bg-muted-foreground/25" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full grid-cols-3 gap-1.5 max-w-[230px]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col justify-between space-y-2 rounded-lg border border-border bg-muted/60 p-2"
          >
            {/* 5 star placeholder bar */}
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, star) => (
                <div key={star} className="size-1.5 rounded-xs bg-muted-foreground/45" />
              ))}
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-xs bg-muted-foreground/25" />
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/25" />
            </div>
            <div className="flex items-center gap-1 pt-1 border-t border-border">
              <div className="size-2.5 rounded-full bg-muted-foreground/45" />
              <div className="h-1.5 w-6 rounded-xs bg-muted-foreground/25" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
