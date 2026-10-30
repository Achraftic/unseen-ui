"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[UnseenUI] Site error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="space-y-2">
        <h2 className="text-foreground text-2xl font-medium tracking-tight">
          Something went wrong
        </h2>
        <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
          We encountered an error loading this content. Try refreshing or browse other blocks.
        </p>
        {error.digest && (
          <p className="text-muted-foreground/60 font-mono text-xs">Error ID: {error.digest}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button size="sm" onClick={reset}>
          Try Again
        </Button>
        <Button size="sm" variant="ghost" asChild>
          <Link href="/">Browse Blocks</Link>
        </Button>
      </div>
    </div>
  );
}
