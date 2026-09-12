"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CategoryError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ShadowUI] Category page error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center gap-6 px-4 text-center sm:px-6">
      <div className="space-y-2">
        <h2 className="font-medium text-2xl text-foreground tracking-tight">
          Failed to load blocks
        </h2>
        <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
          This category could not be loaded. The blocks may have a rendering issue or the data might
          be temporarily unavailable.
        </p>
        {error.digest && (
          <p className="font-mono text-muted-foreground/60 text-xs">Error ID: {error.digest}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button size="sm" onClick={reset}>
          Retry
        </Button>
        <Button size="sm" variant="ghost" asChild>
          <Link href="/">Back to All Categories</Link>
        </Button>
      </div>
    </div>
  );
}
