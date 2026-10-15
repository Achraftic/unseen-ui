"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/features/feedback";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[UnseenUI] Root error:", error);
  }, [error]);

  return (
    <ErrorState
      title="Something went wrong"
      description="An unexpected error occurred while loading this page. Please try again or return to the homepage."
      digest={error.digest}
      onRetry={reset}
      actionHref="/"
      actionLabel="Back to Home"
      fullScreen
    />
  );
}
