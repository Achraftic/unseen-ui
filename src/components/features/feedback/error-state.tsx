"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ErrorStateProps {
  title?: string;
  description?: string;
  digest?: string;
  onRetry?: () => void;
  actionHref?: string;
  actionLabel?: string;
  className?: string;
  fullScreen?: boolean;
}

export function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred while loading this page. Please try again or return to the homepage.",
  digest,
  onRetry,
  actionHref = "/",
  actionLabel = "Back to Home",
  className,
  fullScreen = false,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-6 px-4 text-center",
        fullScreen ? "bg-background min-h-screen" : "mx-auto min-h-[60vh] max-w-7xl sm:px-6",
        className,
      )}>
      <div className="space-y-2">
        <h2 className="text-foreground text-2xl font-medium tracking-tight">{title}</h2>
        <p className="text-muted-foreground max-w-md text-sm leading-relaxed">{description}</p>
        {digest && <p className="text-muted-foreground/60 font-mono text-xs">Error ID: {digest}</p>}
      </div>
      <div className="flex items-center gap-3">
        {onRetry && (
          <Button size="sm" onClick={onRetry}>
            Try Again
          </Button>
        )}
        <Button size="sm" variant="ghost" asChild>
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      </div>
    </div>
  );
}
