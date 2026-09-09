import * as React from "react";
import type { BaseSkeletonProps } from "./types";

export function Faq01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-2 gap-2.5">
        {/* Left side: Intro Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-2.5 space-y-2">
          <div className="space-y-1">
            <div className="h-1.5 w-10 rounded-xs bg-primary/70" />
            <div className="h-3 w-16 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="pt-2 border-t border-border">
            <div className="h-3.5 w-full rounded-md border border-border bg-muted/40" />
          </div>
        </div>

        {/* Right side: Accordion list */}
        <div className="space-y-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={`rounded-xl border border-border bg-card p-2 ${
                i === 0 ? "border-primary/40 bg-accent/20" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="h-2 w-14 rounded-xs bg-foreground/80" />
                <div className="size-2 rounded-xs bg-muted-foreground/50" />
              </div>
              {i === 0 && (
                <div className="mt-1.5 space-y-1 pt-1 border-t border-border/50">
                  <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
                  <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Faq02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full max-w-[240px] grid-cols-12 gap-2.5">
        {/* Left column: Heading & CTA button */}
        <div className="col-span-5 space-y-2">
          <div className="h-1.5 w-10 rounded-xs bg-primary/70" />
          <div className="space-y-1">
            <div className="h-3 w-16 rounded-xs bg-foreground" />
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
          </div>
          <div className="h-4 w-14 rounded-lg bg-foreground mt-2" />
        </div>

        {/* Right column: Question cards with chevron */}
        <div className="col-span-7 space-y-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card p-2 space-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="h-2 w-18 rounded-xs bg-foreground/80" />
                <svg className="size-2.5 text-muted-foreground/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              {i === 0 && (
                <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40 pt-0.5" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactForm01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[210px] space-y-2 rounded-2xl border border-border bg-card p-3.5 shadow-xs">
        <div className="space-y-0.5">
          <div className="h-3 w-18 rounded-xs bg-foreground" />
          <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <div className="h-5 rounded-md border border-border bg-muted/20" />
          <div className="h-5 rounded-md border border-border bg-muted/20" />
        </div>
        <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
        <div className="h-8 w-full rounded-md border border-border bg-muted/20" />
        <div className="h-5 w-full rounded-md bg-foreground" />
      </div>
    </div>
  );
}

export function Table01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full flex-col justify-center p-6 ${className}`}>
      <div className="w-full max-w-[240px] mx-auto rounded-2xl border border-border bg-card p-3 space-y-2 shadow-xs">
        {/* Table title */}
        <div className="border-b border-border pb-1.5 space-y-0.5">
          <div className="h-2.5 w-18 rounded-xs bg-foreground" />
          <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
        </div>

        {/* Header row */}
        <div className="flex justify-between items-center text-xs pb-1 border-b border-border/60">
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/50" />
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/50" />
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/50 text-right" />
        </div>

        {/* Rows with product thumbnail, name+sku, and status badge */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between py-1">
            <div className="flex items-center gap-1.5">
              <div className="size-5 rounded-md bg-muted border border-border shrink-0" />
              <div className="space-y-0.5">
                <div className="h-2 w-14 rounded-xs bg-foreground/80" />
                <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
              </div>
            </div>
            <div className="h-2.5 w-8 rounded-full bg-muted border border-border" />
            <div className="h-2 w-6 rounded-xs bg-foreground text-right" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Team01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="grid w-full grid-cols-3 gap-1.5 max-w-[240px]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center space-y-1.5 rounded-xl border border-border bg-card p-2 text-center shadow-xs"
          >
            <div className="size-7 rounded-full bg-muted border border-border" />
            <div className="h-2 w-10 rounded-xs bg-foreground" />
            <div className="h-1.5 w-8 rounded-full bg-muted" />
            <div className="flex gap-1 pt-0.5">
              <div className="size-2 rounded-full bg-muted-foreground/30" />
              <div className="size-2 rounded-full bg-muted-foreground/30" />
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
      <div className="grid w-full grid-cols-3 gap-1.5 max-w-[240px]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col justify-between space-y-2 rounded-xl border border-border bg-card p-2 shadow-xs"
          >
            {/* 5 star rating */}
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, star) => (
                <div key={star} className="size-1.5 rounded-xs bg-primary/70" />
              ))}
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-xs bg-muted-foreground/50" />
              <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
            </div>
            <div className="flex items-center gap-1 pt-1 border-t border-border">
              <div className="size-3 rounded-full bg-muted border border-border" />
              <div className="h-1.5 w-8 rounded-xs bg-foreground/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
