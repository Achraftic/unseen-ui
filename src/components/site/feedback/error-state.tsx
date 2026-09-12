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
        fullScreen ? "min-h-screen bg-background" : "mx-auto min-h-[60vh] max-w-7xl sm:px-6",
        className,
      )}>
      <div className="space-y-2">
        <h2 className="font-medium text-2xl text-foreground tracking-tight">{title}</h2>
        <p className="max-w-md text-muted-foreground text-sm leading-relaxed">{description}</p>
        {digest && <p className="font-mono text-muted-foreground/60 text-xs">Error ID: {digest}</p>}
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
