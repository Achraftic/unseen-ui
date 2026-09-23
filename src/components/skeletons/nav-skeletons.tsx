import type { BaseSkeletonProps } from "./types";

export function Sidebar01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Faithful representation of the standalone Sidebar01 block */}
      <div className="flex h-44 w-44 flex-col justify-between rounded-2xl border border-border bg-card p-3 shadow-xs">
        <div className="space-y-3">
          {/* Brand Header */}
          <div className="flex items-center gap-2 px-1">
            <div className="size-6 rounded-lg bg-foreground" />
            <div className="space-y-0.5">
              <div className="h-2 w-16 rounded-xs bg-foreground" />
              <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/40" />
            </div>
          </div>

          {/* Nav Items */}
          <div className="space-y-1">
            {/* Active Item */}
            <div className="flex items-center justify-between rounded-lg bg-foreground/20 px-2 py-1 text-background">
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-xs bg-background" />
                <div className="h-1.5 w-12 rounded-xs bg-background" />
              </div>
            </div>
            {/* Other Items */}
            <div className="flex items-center justify-between rounded-lg px-2 py-1">
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-xs bg-muted-foreground/40" />
                <div className="h-1.5 w-10 rounded-xs bg-muted-foreground/50" />
              </div>
              <div className="h-2 w-4 rounded-full border border-border bg-muted" />
            </div>
            <div className="flex items-center justify-between rounded-lg px-2 py-1">
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-xs bg-muted-foreground/40" />
                <div className="h-1.5 w-12 rounded-xs bg-muted-foreground/50" />
              </div>
            </div>
          </div>
        </div>

        {/* User footer */}
        <div className="flex items-center gap-2 border-border border-t px-1 pt-2">
          <div className="size-5 rounded-full border border-border bg-muted" />
          <div className="space-y-0.5">
            <div className="h-1.5 w-12 rounded-xs bg-foreground/80" />
            <div className="h-1 w-8 rounded-xs bg-muted-foreground/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SidebarCompactSkeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      {/* Faithful representation of the standalone compact rail */}
      <div className="flex h-44 w-12 flex-col items-center justify-between rounded-2xl border border-border bg-card py-3 shadow-xs">
        {/* Brand Icon */}
        <div className="size-6 rounded-lg bg-foreground" />

        {/* Nav Icons */}
        <div className="space-y-2">
          <div className="size-6 rounded-lg bg-foreground" />
          <div className="size-6 rounded-lg border border-border bg-muted" />
          <div className="size-6 rounded-lg border border-border bg-muted" />
          <div className="size-6 rounded-lg border border-border bg-muted" />
        </div>

        {/* User Avatar */}
        <div className="size-5 rounded-full border border-border bg-muted" />
      </div>
    </div>
  );
}

export function SidebarDashboard01Skeleton({ className = "" }: BaseSkeletonProps) {
  return (
    <div className={`flex w-full items-center justify-center p-6 ${className}`}>
      <div className="flex h-44 w-full max-w-[280px] overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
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
          <div className="flex items-center justify-between border-border/50 border-b pb-1.5">
            <div className="h-2 w-14 rounded-xs bg-foreground/80" />
            <div className="flex gap-1">
              <div className="h-3 w-8 rounded-md bg-foreground" />
              <div className="size-3 rounded-md bg-muted" />
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="space-y-1 rounded-lg border border-border/60 bg-card p-1.5">
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
              <div className="h-2.5 w-6 rounded-xs bg-foreground" />
            </div>
            <div className="space-y-1 rounded-lg border border-border/60 bg-card p-1.5">
              <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/40" />
              <div className="h-2.5 w-6 rounded-xs bg-foreground" />
            </div>
          </div>
          {/* Table snippet */}
          <div className="space-y-1 rounded-lg border border-border/60 bg-card p-1.5">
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
      <div className="flex w-full max-w-[240px] items-center justify-between rounded-full border border-border bg-card px-3 py-1.5 shadow-xs">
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
      <div className="flex w-full max-w-[240px] items-center justify-between rounded-xl border border-border bg-card px-3 py-1.5 shadow-xs">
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
      <div className="w-full max-w-[210px] space-y-2 rounded-2xl border border-border bg-card p-3 shadow-xs">
        <div className="flex items-center justify-between border-border/60 border-b pb-2">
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
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 shadow-xs">
          <div className="size-3.5 rounded-md bg-muted" />
          <div className="h-2 w-10 rounded-xs bg-foreground" />
        </div>
        {/* Right capsule */}
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 shadow-xs">
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/50" />
          <div className="h-3 w-12 rounded-full bg-foreground" />
        </div>
      </div>
    </div>
  );
}
