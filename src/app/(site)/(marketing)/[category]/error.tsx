"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/features/feedback";

export default function CategoryError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[UnseenUI] Category page error:", error);
  }, [error]);

  return (
    <ErrorState
      title="Failed to load blocks"
      description="This category could not be loaded. The blocks may have a rendering issue or the data might be temporarily unavailable."
      digest={error.digest}
      onRetry={reset}
      actionHref="/"
      actionLabel="Back to All Categories"
    />
  );
}
