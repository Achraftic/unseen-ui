import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function Login01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-2.5 p-4">
      {/* Title */}
      <div className="space-y-1">
        <div className="h-3 w-20 rounded-xs bg-foreground" />
        <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
      </div>

      {/* Inputs */}
      <div className="space-y-2 pt-1">
        <div className="space-y-1">
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/40" />
          <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/30" />
          </div>
          <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
        </div>
      </div>

      {/* Submit */}
      <div className="mt-1 h-5 w-full rounded-md bg-[#0055FF]" />
    </SkeletonLayout>
  );
}

export function LoginGradientSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="relative space-y-2.5 p-4 text-center">
      {/* Ambient lighting glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#0055FF]/30 to-[#3171C6]/20 blur-xl" />

      {/* Centered logo */}
      <div className="relative mx-auto flex size-7 items-center justify-center rounded-full bg-foreground text-background">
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
      <div className="relative h-5 w-full rounded-md bg-[#0055FF]" />
    </SkeletonLayout>
  );
}

export function LoginWithEmailSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[240px]" cardClassName="flex p-0">
      {/* Left column: form */}
      <div className="w-3/5 space-y-2 border-border border-r p-3">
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
          <div className="flex h-4 w-full items-center justify-center gap-1 rounded-md border border-border bg-muted/20">
            <div className="size-2 rounded-xs bg-muted-foreground/50" />
            <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/50" />
          </div>
        </div>
      </div>
      {/* Right column: photography with quote overlay */}
      <div className="relative flex w-2/5 flex-col justify-end overflow-hidden bg-muted/50 p-2">
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
        <div className="relative space-y-1">
          <div className="h-1.5 w-full rounded-xs bg-foreground/60" />
          <div className="h-1.5 w-3/4 rounded-xs bg-foreground/60" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function AuthCard01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="space-y-2.5 bg-card/80 p-4 text-center shadow-sm backdrop-blur-md">
      <div className="mx-auto size-6 rounded-lg bg-primary" />
      <div className="mx-auto h-2.5 w-20 rounded-xs bg-foreground" />
      <div className="space-y-1.5 pt-1">
        <div className="h-4 w-full rounded-md border border-border bg-muted/30" />
        <div className="h-4 w-full rounded-md bg-primary" />
      </div>
    </SkeletonLayout>
  );
}

export function LoginDefaultSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-2.5 p-4">
      <div className="h-3 w-14 rounded-xs bg-foreground" />
      <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
      <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
      <div className="mt-1 h-5 w-full rounded-md bg-foreground" />
    </SkeletonLayout>
  );
}

export function LoginSplit01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[260px]"
      cardClassName="flex p-0 overflow-hidden">
      {/* Left column: form */}
      <div className="w-3/5 space-y-2.5 p-3.5">
        <div className="flex items-center gap-1.5">
          <div className="size-3.5 rounded-xs bg-foreground" />
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/60" />
        </div>
        <div className="space-y-1">
          <div className="h-2.5 w-18 rounded-xs bg-foreground" />
          <div className="h-1.5 w-24 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="space-y-1.5 pt-1">
          <div className="h-4 w-full rounded-md border border-border bg-muted/20" />
          <div className="h-4 w-full rounded-md border border-border bg-muted/20" />
          <div className="mt-1 h-4 w-16 rounded-full bg-foreground" />
        </div>
      </div>
      {/* Right column: artwork banner */}
      <div className="relative flex w-2/5 flex-col justify-end overflow-hidden border-border/50 border-l bg-muted/40 p-2.5">
        <div className="space-y-1 rounded-md border border-border/40 bg-card/60 p-1.5 backdrop-blur-xs">
          <div className="h-1 w-full rounded-xs bg-foreground/60" />
          <div className="h-1 w-2/3 rounded-xs bg-muted-foreground/50" />
        </div>
      </div>
    </SkeletonLayout>
  );
}
