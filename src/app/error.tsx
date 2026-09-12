"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ShadowUI] Root error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <div className="space-y-2">
        <h2 className="font-medium text-2xl text-foreground tracking-tight">
          Something went wrong
        </h2>
        <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
          An unexpected error occurred while loading this page. Please try again or return to the
          homepage.
        </p>
        {error.digest && (
          <p className="font-mono text-muted-foreground/60 text-xs">Error ID: {error.digest}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button size="sm" onClick={reset}>
          Try Again
        </Button>
        <Button size="sm" variant="ghost" asChild>
          <a href="/">Back to Home</a>
        </Button>
      </div>
    </div>
  );
}
