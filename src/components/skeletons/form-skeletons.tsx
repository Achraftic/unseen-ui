import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function ContactForm01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="space-y-2 p-3.5">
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
    </SkeletonLayout>
  );
}

export function MultiSelect01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2 p-3.5">
      <div className="space-y-0.5">
        <div className="h-2.5 w-24 rounded-xs bg-foreground" />
        <div className="h-1.5 w-32 rounded-xs bg-muted-foreground/40" />
      </div>
      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
        <div className="h-4.5 rounded-md border border-border bg-muted/20" />
        <div className="h-4.5 rounded-md border border-border bg-muted/20" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="h-4.5 rounded-md border border-border bg-muted/30" />
        <div className="h-4.5 rounded-md border border-border bg-muted/30" />
      </div>
      <div className="flex min-h-7 flex-wrap items-center gap-1 rounded-md border border-border bg-muted/15 p-1.5">
        <div className="flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5">
          <div className="h-2 w-7 rounded-xs bg-foreground/80" />
          <div className="size-1 rounded-xs bg-muted-foreground/60" />
        </div>
        <div className="flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5">
          <div className="h-2 w-9 rounded-xs bg-foreground/80" />
          <div className="size-1 rounded-xs bg-muted-foreground/60" />
        </div>
        <div className="h-2 w-4 rounded-xs bg-muted-foreground/30" />
      </div>
      <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
      <div className="h-5 w-full rounded-md bg-foreground" />
    </SkeletonLayout>
  );
}

export function OtpFormSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="p-4">
      <div className="flex items-center justify-center gap-2">
        <div className="size-8 rounded-md border border-border bg-muted/30" />
        <div className="size-8 rounded-md border border-border bg-muted/30" />
        <div className="size-8 rounded-md border border-border bg-muted/30" />
        <div className="size-8 rounded-md border border-border bg-muted/30" />
      </div>
    </SkeletonLayout>
  );
}

export function JobOnboardingFormSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[210px]"
      cardClassName="space-y-2.5 p-3.5">
      <div className="space-y-1">
        <div className="flex justify-between">
          <div className="h-2 w-14 rounded-xs bg-foreground" />
          <div className="h-2 w-6 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="h-1 w-full rounded-full bg-muted">
          <div className="h-full w-1/3 rounded-full bg-foreground" />
        </div>
      </div>
      <div className="space-y-1 pt-1">
        <div className="h-2 w-12 rounded-xs bg-muted-foreground/60" />
        <div className="h-5 w-full rounded-md border border-border bg-muted/20" />
      </div>
      <div className="space-y-1 pt-0.5">
        <div className="h-2 w-10 rounded-xs bg-muted-foreground/60" />
        <div className="flex flex-wrap gap-1">
          <div className="h-3.5 w-10 rounded-full bg-foreground" />
          <div className="h-3.5 w-11 rounded-full bg-muted" />
          <div className="h-3.5 w-9 rounded-full bg-muted" />
        </div>
      </div>
      <div className="flex justify-between pt-1">
        <div className="h-4 w-10 rounded-md bg-muted/40" />
        <div className="h-4 w-12 rounded-md bg-foreground" />
      </div>
    </SkeletonLayout>
  );
}

export function DropzoneForm01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2 p-3.5">
      <div className="space-y-0.5">
        <div className="h-2.5 w-20 rounded-xs bg-foreground" />
        <div className="h-1.5 w-28 rounded-xs bg-muted-foreground/40" />
      </div>
      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
        <div className="h-4.5 rounded-md border border-border bg-muted/20" />
        <div className="h-4.5 rounded-md border border-border bg-muted/20" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="h-4.5 rounded-md border border-border bg-muted/30" />
        <div className="h-4.5 rounded-md border border-border bg-muted/30" />
      </div>
      <div className="flex h-10 w-full flex-col items-center justify-center rounded-md border border-border border-dashed bg-muted/15 p-1">
        <div className="size-3 rounded-xs bg-muted-foreground/40" />
        <div className="mt-1 h-1 w-16 rounded-xs bg-muted-foreground/30" />
      </div>
      <div className="h-6 w-full rounded-md border border-border bg-muted/20" />
      <div className="h-5 w-full rounded-md bg-foreground" />
    </SkeletonLayout>
  );
}
