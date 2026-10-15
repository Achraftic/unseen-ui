import type { BaseSkeletonProps } from "@/components/skeletons/types";

export function Sidebar01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex h-44 w-full max-w-[280px] overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-xs">
        {/* Sidebar */}
        <div className="flex w-24 flex-col justify-between border-border border-r p-2.5">
          <div className="space-y-2">
            {/* Brand Header */}
            <div className="flex items-center gap-1.5">
              <div className="size-4 rounded-md bg-foreground" />
              <div className="space-y-0.5">
                <div className="h-1.5 w-10 rounded-xs bg-foreground" />
                <div className="h-1 w-6 rounded-xs bg-muted-foreground/40" />
              </div>
            </div>

            {/* Nav Items */}
            <div className="space-y-1">
              <div className="flex items-center justify-between rounded-md bg-foreground/15 px-1.5 py-1">
                <div className="size-2 rounded-xs bg-foreground" />
                <div className="h-1 w-8 rounded-xs bg-foreground" />
              </div>
              <div className="flex items-center justify-between rounded-md px-1.5 py-1">
                <div className="size-2 rounded-xs bg-muted-foreground/40" />
                <div className="h-1 w-7 rounded-xs bg-muted-foreground/50" />
              </div>
              <div className="flex items-center justify-between rounded-md px-1.5 py-1">
                <div className="size-2 rounded-xs bg-muted-foreground/40" />
                <div className="h-1 w-8 rounded-xs bg-muted-foreground/50" />
              </div>
            </div>
          </div>

          {/* User Footer */}
          <div className="flex items-center gap-1.5 pt-1">
            <div className="size-3.5 rounded-full border border-border bg-muted" />
            <div className="h-1 w-8 rounded-xs bg-foreground/70" />
          </div>
        </div>

        {/* Main Content Area with Skeleton Content */}
        <div className="flex flex-1 flex-col gap-2 p-2.5">
          <div className="flex items-center justify-between pb-0.5">
            <div className="h-1.5 w-12 rounded-xs bg-foreground/70" />
            <div className="size-3 rounded-xs bg-muted" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="aspect-video rounded-md border border-border/50 bg-muted/40" />
            <div className="aspect-video rounded-md border border-border/50 bg-muted/40" />
          </div>
          <div className="h-14 flex-1 rounded-md border border-border/50 bg-muted/30" />
        </div>
      </div>
    </div>
  );
}

export function SidebarDashboard01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex h-44 w-full max-w-[280px] overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-xs">
        {/* Sidebar wireframe */}
        <div className="flex w-16 flex-col justify-between border-border border-r bg-muted/30 p-2">
          <div className="space-y-2">
            <div className="size-4 rounded-md bg-foreground" />
            <div className="space-y-1">
              <div className="h-2 w-full rounded-xs bg-foreground/70" />
              <div className="h-2 w-full rounded-xs bg-muted-foreground/30" />
              <div className="h-2 w-full rounded-xs bg-muted-foreground/30" />
            </div>
          </div>
          <div className="size-4 rounded-full bg-foreground/50" />
        </div>
        {/* Main dashboard wireframe */}
        <div className="flex-1 space-y-2 overflow-hidden bg-background/50 p-2">
          {/* Header */}
          <div className="flex items-center justify-between pb-1">
            <div className="h-2 w-14 rounded-xs bg-foreground/80" />
            <div className="flex gap-1">
              <div className="h-3 w-8 rounded-md bg-foreground" />
              <div className="size-3 rounded-md bg-muted" />
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="space-y-1 rounded-lg border border-border/60 bg-card p-1.5 text-card-foreground">
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
              <div className="h-2.5 w-6 rounded-xs bg-foreground" />
            </div>
            <div className="space-y-1 rounded-lg border border-border/60 bg-card p-1.5 text-card-foreground">
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
              <div className="h-2.5 w-6 rounded-xs bg-foreground" />
            </div>
          </div>
          {/* Table snippet */}
          <div className="space-y-1 rounded-lg border border-border/60 bg-card p-1.5 text-card-foreground">
            <div className="h-1.5 w-12 rounded-xs bg-foreground/70" />
            <div className="h-1 w-full rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Floating pill navbar */}
      <div className="flex w-full max-w-[240px] items-center justify-between rounded-full border border-border bg-card px-3 py-1.5 text-card-foreground shadow-xs">
        <div className="flex items-center gap-1.5">
          <div className="size-3.5 rounded-full bg-foreground" />
          <div className="h-2 w-10 rounded-xs bg-foreground" />
        </div>
        <div className="flex gap-2">
          <div className="h-1.5 w-6 rounded-xs bg-muted-foreground/40" />
          <div className="h-1.5 w-6 rounded-xs bg-muted-foreground/40" />
          <div className="h-1.5 w-6 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="h-4 w-10 rounded-full bg-foreground" />
      </div>
    </div>
  );
}

export function Header02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Edge-to-edge navbar with search */}
      <div className="flex w-full max-w-[240px] items-center justify-between rounded-lg border border-border bg-card px-3 py-1.5 text-card-foreground shadow-xs">
        <div className="flex items-center gap-1.5">
          <div className="size-3.5 rounded-md bg-foreground" />
          <div className="h-2 w-8 rounded-xs bg-foreground" />
        </div>
        {/* Search bar with shortcut pill */}
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/20 px-2 py-1">
          <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/40" />
          <div className="h-2 w-4 rounded-xs border border-border bg-muted" />
        </div>
        <div className="size-4 rounded-full border border-border bg-muted" />
      </div>
    </div>
  );
}

export function HeaderNotifications01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="w-full max-w-[210px] space-y-2 rounded-lg border border-border bg-card p-3 text-card-foreground shadow-xs">
        <div className="flex items-center justify-between pb-1.5">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-14 rounded-xs bg-foreground" />
            <div className="size-2 rounded-full bg-[#0055FF]" />
          </div>
          <div className="h-2 w-8 rounded-xs bg-muted-foreground/40" />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-start gap-1.5 rounded-lg bg-muted/40 p-1.5">
            <div className="size-4 shrink-0 rounded-xs bg-[#0055FF]/20" />
            <div className="flex-1 space-y-1">
              <div className="h-2 w-16 rounded-xs bg-foreground/80" />
              <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
            </div>
          </div>
          <div className="flex items-start gap-1.5 rounded-lg p-1.5">
            <div className="size-4 shrink-0 rounded-xs bg-muted" />
            <div className="flex-1 space-y-1">
              <div className="h-2 w-14 rounded-xs bg-foreground/70" />
              <div className="h-1.5 w-4/5 rounded-xs bg-muted-foreground/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header03Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Floating dual capsule header wireframe */}
      <div className="flex w-full max-w-[240px] items-center justify-between gap-2">
        {/* Left capsule */}
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 text-card-foreground shadow-xs">
          <div className="size-3.5 rounded-md bg-muted" />
          <div className="h-2 w-10 rounded-xs bg-foreground" />
        </div>
        {/* Right capsule */}
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 text-card-foreground shadow-xs">
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/50" />
          <div className="h-3 w-12 rounded-full bg-foreground" />
        </div>
      </div>
    </div>
  );
}
