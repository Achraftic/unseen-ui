import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function LoginGradientSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[200px]"
      cardClassName="relative space-y-2.5 p-4 text-center">
      {/* Ambient lighting glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#0055FF]/30 to-[#3171C6]/20 blur-xl" />

      {/* Centered logo */}
      <div className="bg-foreground text-background relative mx-auto flex size-7 items-center justify-center rounded-full">
        <div className="bg-background size-2 rounded-xs" />
      </div>

      {/* Headline & Subtitle */}
      <div className="relative space-y-1">
        <div className="bg-foreground mx-auto h-3 w-20 rounded-xs" />
        <div className="bg-muted-foreground/40 mx-auto h-1.5 w-24 rounded-xs" />
      </div>

      {/* Input fields */}
      <div className="relative space-y-1.5 pt-1">
        <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
        <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
        {/* Remember me row */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <div className="border-border bg-muted/30 size-2.5 rounded-xs border" />
          <div className="bg-muted-foreground/40 h-1.5 w-14 rounded-xs" />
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
      <div className="w-3/5 space-y-2 p-3">
        <div className="bg-foreground size-4 rounded-xs" />
        <div className="space-y-0.5">
          <div className="bg-foreground h-2.5 w-16 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-12 rounded-xs" />
        </div>
        <div className="space-y-1.5 pt-1">
          <div className="border-border bg-muted/20 h-4 w-full rounded-md border" />
          <div className="bg-foreground h-4 w-full rounded-md" />
          {/* Or continue with indicator */}
          <div className="flex items-center justify-center py-0.5">
            <div className="bg-muted-foreground/30 h-1 w-6 rounded-xs" />
          </div>
          {/* Google button */}
          <div className="border-border bg-muted/20 flex h-4 w-full items-center justify-center gap-1 rounded-md border">
            <div className="bg-muted-foreground/50 size-2 rounded-xs" />
            <div className="bg-muted-foreground/50 h-1.5 w-12 rounded-xs" />
          </div>
        </div>
      </div>
      {/* Right column: photography with quote overlay */}
      <div className="bg-muted/50 relative flex w-2/5 flex-col justify-end overflow-hidden p-2">
        <div className="from-foreground/20 absolute inset-0 bg-gradient-to-t to-transparent" />
        <div className="relative space-y-1">
          <div className="bg-foreground/60 h-1.5 w-full rounded-xs" />
          <div className="bg-foreground/60 h-1.5 w-3/4 rounded-xs" />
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
      <div className="bg-primary mx-auto size-6 rounded-lg" />
      <div className="bg-foreground mx-auto h-2.5 w-20 rounded-xs" />
      <div className="space-y-1.5 pt-1">
        <div className="border-border bg-muted/30 h-4 w-full rounded-md border" />
        <div className="bg-primary h-4 w-full rounded-md" />
      </div>
    </SkeletonLayout>
  );
}

export function LoginDefaultSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-2.5 p-4">
      <div className="bg-foreground h-3 w-14 rounded-xs" />
      <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
      <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
      <div className="bg-foreground mt-1 h-5 w-full rounded-md" />
    </SkeletonLayout>
  );
}

export function ForgotPassword01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[200px]" cardClassName="space-y-2.5 p-4">
      <div className="bg-muted/80 size-6 rounded-md" />
      <div className="space-y-1 pt-1">
        <div className="bg-foreground h-2.5 w-20 rounded-xs" />
        <div className="bg-muted-foreground/40 h-1.5 w-28 rounded-xs" />
      </div>
      <div className="space-y-1.5 pt-1">
        <div className="bg-muted-foreground/40 h-1.5 w-12 rounded-xs" />
        <div className="border-border bg-muted/20 h-4.5 w-full rounded-md border" />
      </div>
      <div className="bg-foreground h-4.5 w-full rounded-md" />
      <div className="bg-muted-foreground/30 mx-auto h-2 w-14 rounded-xs" />
    </SkeletonLayout>
  );
}
