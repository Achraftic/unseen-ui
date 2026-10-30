import type { BaseSkeletonProps } from "@/components/skeletons/types";

export function Sidebar01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground flex h-44 w-full max-w-[280px] overflow-hidden rounded-lg border shadow-xs">
        {/* Sidebar */}
        <div className="border-border flex w-24 flex-col justify-between border-r p-2.5">
          <div className="space-y-2">
            {/* Brand Header */}
            <div className="flex items-center gap-1.5">
              <div className="bg-foreground size-4 rounded-md" />
              <div className="space-y-0.5">
                <div className="bg-foreground h-1.5 w-10 rounded-xs" />
                <div className="bg-muted-foreground/40 h-1 w-6 rounded-xs" />
              </div>
            </div>

            {/* Nav Items */}
            <div className="space-y-1">
              <div className="bg-foreground/15 flex items-center justify-between rounded-md px-1.5 py-1">
                <div className="bg-foreground size-2 rounded-xs" />
                <div className="bg-foreground h-1 w-8 rounded-xs" />
              </div>
              <div className="flex items-center justify-between rounded-md px-1.5 py-1">
                <div className="bg-muted-foreground/40 size-2 rounded-xs" />
                <div className="bg-muted-foreground/50 h-1 w-7 rounded-xs" />
              </div>
              <div className="flex items-center justify-between rounded-md px-1.5 py-1">
                <div className="bg-muted-foreground/40 size-2 rounded-xs" />
                <div className="bg-muted-foreground/50 h-1 w-8 rounded-xs" />
              </div>
            </div>
          </div>

          {/* User Footer */}
          <div className="flex items-center gap-1.5 pt-1">
            <div className="border-border bg-muted size-3.5 rounded-full border" />
            <div className="bg-foreground/70 h-1 w-8 rounded-xs" />
          </div>
        </div>

        {/* Main Content Area with Skeleton Content */}
        <div className="flex flex-1 flex-col gap-2 p-2.5">
          <div className="flex items-center justify-between pb-0.5">
            <div className="bg-foreground/70 h-1.5 w-12 rounded-xs" />
            <div className="bg-muted size-3 rounded-xs" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="border-border/50 bg-muted/40 aspect-video rounded-md border" />
            <div className="border-border/50 bg-muted/40 aspect-video rounded-md border" />
          </div>
          <div className="border-border/50 bg-muted/30 h-14 flex-1 rounded-md border" />
        </div>
      </div>
    </div>
  );
}

export function SidebarDashboard01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground flex h-44 w-full max-w-[280px] overflow-hidden rounded-lg border shadow-xs">
        {/* Sidebar wireframe */}
        <div className="border-border bg-muted/30 flex w-16 flex-col justify-between border-r p-2">
          <div className="space-y-2">
            <div className="bg-foreground size-4 rounded-md" />
            <div className="space-y-1">
              <div className="bg-foreground/70 h-2 w-full rounded-xs" />
              <div className="bg-muted-foreground/30 h-2 w-full rounded-xs" />
              <div className="bg-muted-foreground/30 h-2 w-full rounded-xs" />
            </div>
          </div>
          <div className="bg-foreground/50 size-4 rounded-full" />
        </div>
        {/* Main dashboard wireframe */}
        <div className="bg-background/50 flex-1 space-y-2 overflow-hidden p-2">
          {/* Header */}
          <div className="flex items-center justify-between pb-1">
            <div className="bg-foreground/80 h-2 w-14 rounded-xs" />
            <div className="flex gap-1">
              <div className="bg-foreground h-3 w-8 rounded-md" />
              <div className="bg-muted size-3 rounded-md" />
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="border-border/60 bg-card text-card-foreground space-y-1 rounded-lg border p-1.5">
              <div className="bg-muted-foreground/40 h-1.5 w-8 rounded-xs" />
              <div className="bg-foreground h-2.5 w-6 rounded-xs" />
            </div>
            <div className="border-border/60 bg-card text-card-foreground space-y-1 rounded-lg border p-1.5">
              <div className="bg-muted-foreground/40 h-1.5 w-8 rounded-xs" />
              <div className="bg-foreground h-2.5 w-6 rounded-xs" />
            </div>
          </div>
          {/* Table snippet */}
          <div className="border-border/60 bg-card text-card-foreground space-y-1 rounded-lg border p-1.5">
            <div className="bg-foreground/70 h-1.5 w-12 rounded-xs" />
            <div className="bg-muted h-1 w-full rounded-full" />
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
      <div className="border-border bg-card text-card-foreground flex w-full max-w-[240px] items-center justify-between rounded-full border px-3 py-1.5 shadow-xs">
        <div className="flex items-center gap-1.5">
          <div className="bg-foreground size-3.5 rounded-full" />
          <div className="bg-foreground h-2 w-10 rounded-xs" />
        </div>
        <div className="flex gap-2">
          <div className="bg-muted-foreground/40 h-1.5 w-6 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-6 rounded-xs" />
          <div className="bg-muted-foreground/40 h-1.5 w-6 rounded-xs" />
        </div>
        <div className="bg-foreground h-4 w-10 rounded-full" />
      </div>
    </div>
  );
}

export function Header02Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Edge-to-edge navbar with search */}
      <div className="border-border bg-card text-card-foreground flex w-full max-w-[240px] items-center justify-between rounded-lg border px-3 py-1.5 shadow-xs">
        <div className="flex items-center gap-1.5">
          <div className="bg-foreground size-3.5 rounded-md" />
          <div className="bg-foreground h-2 w-8 rounded-xs" />
        </div>
        {/* Search bar with shortcut pill */}
        <div className="border-border bg-muted/20 flex items-center gap-1.5 rounded-lg border px-2 py-1">
          <div className="bg-muted-foreground/40 h-1.5 w-12 rounded-xs" />
          <div className="border-border bg-muted h-2 w-4 rounded-xs border" />
        </div>
        <div className="border-border bg-muted size-4 rounded-full border" />
      </div>
    </div>
  );
}

export function HeaderNotifications01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="border-border bg-card text-card-foreground w-full max-w-[210px] space-y-2 rounded-lg border p-3 shadow-xs">
        <div className="flex items-center justify-between pb-1.5">
          <div className="flex items-center gap-1.5">
            <div className="bg-foreground h-2.5 w-14 rounded-xs" />
            <div className="size-2 rounded-full bg-[#0055FF]" />
          </div>
          <div className="bg-muted-foreground/40 h-2 w-8 rounded-xs" />
        </div>
        <div className="space-y-1.5">
          <div className="bg-muted/40 flex items-start gap-1.5 rounded-lg p-1.5">
            <div className="size-4 shrink-0 rounded-xs bg-[#0055FF]/20" />
            <div className="flex-1 space-y-1">
              <div className="bg-foreground/80 h-2 w-16 rounded-xs" />
              <div className="bg-muted-foreground/40 h-1.5 w-full rounded-xs" />
            </div>
          </div>
          <div className="flex items-start gap-1.5 rounded-lg p-1.5">
            <div className="bg-muted size-4 shrink-0 rounded-xs" />
            <div className="flex-1 space-y-1">
              <div className="bg-foreground/70 h-2 w-14 rounded-xs" />
              <div className="bg-muted-foreground/30 h-1.5 w-4/5 rounded-xs" />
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
        <div className="border-border bg-card text-card-foreground flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 shadow-xs">
          <div className="bg-muted size-3.5 rounded-md" />
          <div className="bg-foreground h-2 w-10 rounded-xs" />
        </div>
        {/* Right capsule */}
        <div className="border-border bg-card text-card-foreground flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 shadow-xs">
          <div className="bg-muted-foreground/50 h-1.5 w-8 rounded-xs" />
          <div className="bg-foreground h-3 w-12 rounded-full" />
        </div>
      </div>
    </div>
  );
}
