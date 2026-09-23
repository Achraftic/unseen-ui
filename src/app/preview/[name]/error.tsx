"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function PreviewError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[UnseenUI] Preview error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-8 text-center">
      <div className="space-y-2">
        <h2 className="font-medium text-foreground text-lg tracking-tight">
          Preview failed to render
        </h2>
        <p className="max-w-sm text-muted-foreground text-sm">
          This block encountered an error during rendering.
        </p>
      </div>
      <Button size="sm" onClick={reset}>
        Retry Preview
      </Button>
    </div>
  );
}
