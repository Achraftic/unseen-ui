import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function Chat02Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2.5 p-3">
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
          <div className="h-3 w-10 rounded-full border border-border bg-muted" />
          <div className="h-3 w-12 rounded-full border border-border bg-muted" />
        </div>
        <div className="h-2.5 w-8 rounded-xs bg-muted-foreground/40" />
      </div>
    </SkeletonLayout>
  );
}

export function PromptInput01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2 p-3">
      {/* Headline banner */}
      <div className="rounded-xl border border-border bg-muted/30 p-2">
        <div className="h-2.5 w-24 rounded-xs bg-foreground" />
      </div>

      {/* Textarea wireframe with toolbar */}
      <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-2">
        <div className="h-2 w-28 rounded-xs bg-muted-foreground/40" />
        <div className="flex items-center justify-between border-border border-t pt-1">
          <div className="flex gap-1">
            <div className="h-3 w-8 rounded-md border border-border bg-muted" />
            <div className="h-3 w-8 rounded-md border border-border bg-muted" />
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
    </SkeletonLayout>
  );
}

export function ChatAssistant01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[240px]" cardClassName="flex p-0">
      {/* Mini sidebar wireframe */}
      <div className="w-16 space-y-1.5 border-border border-r bg-muted/40 p-1.5">
        <div className="h-3 w-full rounded-md border border-border bg-background" />
        <div className="h-2 w-10 rounded-xs bg-muted-foreground/30" />
        <div className="h-2 w-12 rounded-xs bg-muted-foreground/20" />
        <div className="h-2 w-9 rounded-xs bg-muted-foreground/20" />
      </div>

      {/* Mini main chat area */}
      <div className="flex flex-1 flex-col justify-between p-2">
        {/* Header */}
        <div className="flex items-center justify-between border-border/50 border-b pb-1">
          <div className="h-2.5 w-14 rounded-xs bg-foreground/80" />
          <div className="h-3 w-10 rounded-full border border-border bg-background" />
        </div>

        {/* Messages */}
        <div className="my-2 space-y-1.5">
          <div className="ml-auto h-3 w-20 rounded-lg bg-muted/80" />
          <div className="space-y-1 rounded-lg border border-border/50 bg-muted/20 p-1">
            <div className="h-2 w-12 rounded-xs bg-muted-foreground/40" />
            <div className="h-2.5 w-24 rounded-xs bg-foreground/70" />
          </div>
        </div>

        {/* Bottom input */}
        <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-1">
          <div className="h-2 w-14 rounded-xs bg-muted-foreground/40" />
          <div className="size-3.5 rounded-full bg-foreground" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ChatDemo01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[230px]" cardClassName="space-y-3 p-3">
      {/* Header headline */}
      <div className="mx-auto space-y-1 text-center">
        <div className="mx-auto h-2.5 w-24 rounded-xs bg-foreground" />
        <div className="mx-auto h-2 w-16 rounded-xs bg-muted-foreground/50" />
      </div>

      {/* Input card with typewriter line */}
      <div className="space-y-2 rounded-xl border border-border bg-muted/30 p-2">
        <div className="h-2 w-28 rounded-xs bg-foreground/80" />
        <div className="h-2 w-20 rounded-xs bg-muted-foreground/40" />
        <div className="flex items-center justify-between border-border border-t pt-1.5">
          <div className="flex gap-1">
            <div className="size-3 rounded-full border border-border bg-background" />
            <div className="h-3 w-8 rounded-full border border-border bg-background" />
          </div>
          <div className="size-3.5 rounded-full bg-foreground" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ChatDefaultSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="space-y-2.5 p-3">
      <div className="h-3.5 w-20 rounded-xl rounded-tl-xs border border-border bg-muted" />
      <div className="ml-auto h-3.5 w-24 rounded-xl rounded-tr-xs bg-foreground" />
      <div className="mt-2 h-5 w-full rounded-xl border border-border bg-muted/30" />
    </SkeletonLayout>
  );
}

