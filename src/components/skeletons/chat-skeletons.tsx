import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function Chat02Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2.5 p-3">
      {/* Prompt input row */}
      <div className="border-border bg-muted/30 flex items-center justify-between rounded-md border px-2.5 py-2">
        <div className="flex items-center gap-1.5">
          <div className="bg-muted-foreground/50 size-2.5 rounded-full" />
          <div className="bg-muted-foreground/40 h-2 w-20 rounded-xs" />
        </div>
        <div className="bg-foreground size-4 rounded-md" />
      </div>
      {/* Model chips & tools */}
      <div className="flex items-center justify-between pt-0.5">
        <div className="flex gap-1">
          <div className="border-border bg-muted h-3 w-10 rounded-full border" />
          <div className="border-border bg-muted h-3 w-12 rounded-full border" />
        </div>
        <div className="bg-muted-foreground/40 h-2.5 w-8 rounded-xs" />
      </div>
    </SkeletonLayout>
  );
}

export function PromptInput01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[220px]" cardClassName="space-y-2 p-3">
      {/* Textarea wireframe with toolbar */}
      <div className="border-border bg-muted/20 space-y-2 rounded-md border p-2">
        <div className="bg-muted-foreground/40 h-2 w-28 rounded-xs" />
        <div className="flex items-center justify-between pt-1">
          <div className="flex gap-1">
            <div className="border-border bg-muted h-3 w-8 rounded-md border" />
            <div className="border-border bg-muted h-3 w-8 rounded-md border" />
          </div>
          <div className="bg-foreground size-3.5 rounded-full" />
        </div>
      </div>

      {/* Suggestion item rows */}
      <div className="space-y-1 pt-0.5">
        <div className="border-border bg-muted/20 flex items-center justify-between rounded-lg border p-1.5">
          <div className="bg-muted-foreground/50 h-1.5 w-24 rounded-xs" />
          <div className="bg-muted-foreground/30 size-2 rounded-xs" />
        </div>
        <div className="border-border bg-muted/20 flex items-center justify-between rounded-lg border p-1.5">
          <div className="bg-muted-foreground/50 h-1.5 w-20 rounded-xs" />
          <div className="bg-muted-foreground/30 size-2 rounded-xs" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ChatAssistant01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[240px]" cardClassName="flex p-0">
      {/* Mini sidebar wireframe */}
      <div className="border-border bg-muted/40 w-16 space-y-1.5 border-r p-1.5">
        <div className="border-border bg-background h-3 w-full rounded-md border" />
        <div className="bg-muted-foreground/30 h-2 w-10 rounded-xs" />
        <div className="bg-muted-foreground/20 h-2 w-12 rounded-xs" />
        <div className="bg-muted-foreground/20 h-2 w-9 rounded-xs" />
      </div>

      {/* Mini main chat area */}
      <div className="flex flex-1 flex-col justify-between p-2">
        {/* Header */}
        <div className="flex items-center justify-between pb-1">
          <div className="bg-foreground/80 h-2.5 w-14 rounded-xs" />
          <div className="border-border bg-background h-3 w-10 rounded-full border" />
        </div>

        {/* Messages */}
        <div className="my-2 space-y-1.5">
          <div className="bg-muted/80 ml-auto h-3 w-20 rounded-lg" />
          <div className="border-border/50 bg-muted/20 space-y-1 rounded-lg border p-1">
            <div className="bg-muted-foreground/40 h-2 w-12 rounded-xs" />
            <div className="bg-foreground/70 h-2.5 w-24 rounded-xs" />
          </div>
        </div>

        {/* Bottom input */}
        <div className="border-border bg-muted/30 flex items-center justify-between rounded-md border p-1">
          <div className="bg-muted-foreground/40 h-2 w-14 rounded-xs" />
          <div className="bg-foreground size-3.5 rounded-full" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function AiModelSelector01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="space-y-2 p-2.5">
      {/* Popover Header Label */}
      <div className="flex items-center justify-between px-1">
        <div className="bg-muted-foreground/40 h-1.5 w-16 rounded-xs" />
        <div className="bg-muted-foreground/30 size-2 rounded-xs" />
      </div>

      {/* Model Option Rows */}
      <div className="space-y-1">
        {/* Active Model Row */}
        <div className="bg-muted flex items-center justify-between rounded-lg px-2 py-1.5">
          <div className="flex items-center gap-2">
            <div className="bg-foreground/20 size-4 shrink-0 rounded-md" />
            <div className="space-y-0.5">
              <div className="bg-foreground h-2 w-16 rounded-xs" />
              <div className="bg-muted-foreground/40 h-1.5 w-10 rounded-xs" />
            </div>
          </div>
          <div className="bg-foreground size-2.5 rounded-xs" />
        </div>

        {/* Inactive Model Rows */}
        <div className="flex items-center justify-between rounded-lg px-2 py-1.5">
          <div className="flex items-center gap-2">
            <div className="bg-muted size-4 shrink-0 rounded-md" />
            <div className="space-y-0.5">
              <div className="bg-foreground/70 h-2 w-14 rounded-xs" />
              <div className="bg-muted-foreground/30 h-1.5 w-8 rounded-xs" />
            </div>
          </div>
          <div className="border-border bg-background h-3 w-8 rounded-md border" />
        </div>

        <div className="flex items-center justify-between rounded-lg px-2 py-1.5">
          <div className="flex items-center gap-2">
            <div className="bg-muted size-4 shrink-0 rounded-md" />
            <div className="space-y-0.5">
              <div className="bg-foreground/70 h-2 w-18 rounded-xs" />
              <div className="bg-muted-foreground/30 h-1.5 w-9 rounded-xs" />
            </div>
          </div>
          <div className="border-border bg-background h-3 w-10 rounded-md border" />
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ChatDefaultSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} maxWidth="max-w-[210px]" cardClassName="space-y-2.5 p-3">
      <div className="border-border bg-muted h-3.5 w-20 rounded-md rounded-tl-xs border" />
      <div className="bg-foreground ml-auto h-3.5 w-24 rounded-md rounded-tr-xs" />
      <div className="border-border bg-muted/30 mt-2 h-5 w-full rounded-md border" />
    </SkeletonLayout>
  );
}

export function FloatingChatButtonSkeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout
      className={className}
      maxWidth="max-w-[220px]"
      cardClassName="flex min-h-[120px] items-end justify-end p-3">
      <div className="bg-foreground/80 size-8 rounded-full" />
    </SkeletonLayout>
  );
}
