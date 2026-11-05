import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function ContactForm01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="space-y-2 p-3.5">
      <div className="space-y-0.5">
        <div className="bg-foreground h-3 w-18 rounded-xs" />
        <div className="bg-muted-foreground/40 h-1.5 w-24 rounded-xs" />
      </div>
      <div className="grid grid-cols-2 gap-1.5 pt-1">
        <div className="border-border bg-muted/20 h-5 rounded-md border" />
        <div className="border-border bg-muted/20 h-5 rounded-md border" />
      </div>
      <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
      <div className="border-border bg-muted/20 h-8 w-full rounded-md border" />
      <div className="bg-foreground h-5 w-full rounded-md" />
    </SkeletonLayout>
  );
}

export function MultiSelect01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2 p-3.5">
      <div className="space-y-0.5">
        <div className="bg-foreground h-2.5 w-24 rounded-xs" />
        <div className="bg-muted-foreground/40 h-1.5 w-32 rounded-xs" />
      </div>
      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
        <div className="border-border bg-muted/20 h-4.5 rounded-md border" />
        <div className="border-border bg-muted/20 h-4.5 rounded-md border" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="border-border bg-muted/30 h-4.5 rounded-md border" />
        <div className="border-border bg-muted/30 h-4.5 rounded-md border" />
      </div>
      <div className="border-border bg-muted/15 flex min-h-7 flex-wrap items-center gap-1 rounded-md border p-1.5">
        <div className="bg-muted flex items-center gap-1 rounded-md px-1.5 py-0.5">
          <div className="bg-foreground/80 h-2 w-7 rounded-xs" />
          <div className="bg-muted-foreground/60 size-1 rounded-xs" />
        </div>
        <div className="bg-muted flex items-center gap-1 rounded-md px-1.5 py-0.5">
          <div className="bg-foreground/80 h-2 w-9 rounded-xs" />
          <div className="bg-muted-foreground/60 size-1 rounded-xs" />
        </div>
        <div className="bg-muted-foreground/30 h-2 w-4 rounded-xs" />
      </div>
      <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
      <div className="bg-foreground h-5 w-full rounded-md" />
    </SkeletonLayout>
  );
}

export function OtpFormSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="p-4">
      <div className="flex items-center justify-center gap-2">
        <div className="border-border bg-muted/30 size-8 rounded-md border" />
        <div className="border-border bg-muted/30 size-8 rounded-md border" />
        <div className="border-border bg-muted/30 size-8 rounded-md border" />
        <div className="border-border bg-muted/30 size-8 rounded-md border" />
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
          <div className="bg-foreground h-2 w-14 rounded-xs" />
          <div className="bg-muted-foreground/40 h-2 w-6 rounded-xs" />
        </div>
        <div className="bg-muted h-1 w-full rounded-full">
          <div className="bg-foreground h-full w-1/3 rounded-full" />
        </div>
      </div>
      <div className="space-y-1 pt-1">
        <div className="bg-muted-foreground/60 h-2 w-12 rounded-xs" />
        <div className="border-border bg-muted/20 h-5 w-full rounded-md border" />
      </div>
      <div className="space-y-1 pt-0.5">
        <div className="bg-muted-foreground/60 h-2 w-10 rounded-xs" />
        <div className="flex flex-wrap gap-1">
          <div className="bg-foreground h-3.5 w-10 rounded-full" />
          <div className="bg-muted h-3.5 w-11 rounded-full" />
          <div className="bg-muted h-3.5 w-9 rounded-full" />
        </div>
      </div>
      <div className="flex justify-between pt-1">
        <div className="bg-muted/40 h-4 w-10 rounded-md" />
        <div className="bg-foreground h-4 w-12 rounded-md" />
      </div>
    </SkeletonLayout>
  );
}

export function DropzoneForm01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2 p-3.5">
      <div className="space-y-0.5">
        <div className="bg-foreground h-2.5 w-20 rounded-xs" />
        <div className="bg-muted-foreground/40 h-1.5 w-28 rounded-xs" />
      </div>
      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
        <div className="border-border bg-muted/20 h-4.5 rounded-md border" />
        <div className="border-border bg-muted/20 h-4.5 rounded-md border" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="border-border bg-muted/30 h-4.5 rounded-md border" />
        <div className="border-border bg-muted/30 h-4.5 rounded-md border" />
      </div>
      <div className="border-border bg-muted/15 flex h-10 w-full flex-col items-center justify-center rounded-md border border-dashed p-1">
        <div className="bg-muted-foreground/40 size-3 rounded-xs" />
        <div className="bg-muted-foreground/30 mt-1 h-1 w-16 rounded-xs" />
      </div>
      <div className="border-border bg-muted/20 h-6 w-full rounded-md border" />
      <div className="bg-foreground h-5 w-full rounded-md" />
    </SkeletonLayout>
  );
}

export function PasswordStrengthSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" withCard={false}>
      <div className="bg-card flex w-full flex-col gap-3 rounded-2xl p-4 shadow-none">
        <div className="flex flex-col gap-1">
          <div className="bg-foreground h-2.5 w-24 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-32 rounded-xs" />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="bg-muted-foreground/60 h-1.5 w-10 rounded-xs" />
          <div className="bg-muted/30 h-6 w-full rounded-md" />
        </div>
        <div className="bg-muted h-1 w-full rounded-full">
          <div className="bg-foreground h-full w-2/4 rounded-full" />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="bg-muted-foreground/40 h-1.5 w-24 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-28 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-20 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-24 rounded-xs" />
        </div>
      </div>
    </SkeletonLayout>
  );
}
