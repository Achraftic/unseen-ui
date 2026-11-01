"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { DotmSquare3 } from "@/components/ui/custom/dotm-square-3";
import { cn } from "@/lib/utils";

interface GlobalLoadingContextValue {
  readonly isLoading: boolean;
  readonly startLoading: () => void;
  readonly stopLoading: () => void;
}

const GlobalLoadingContext = React.createContext<GlobalLoadingContextValue | undefined>(undefined);

export function useGlobalLoading(): GlobalLoadingContextValue {
  const context = React.useContext(GlobalLoadingContext);
  if (!context) {
    throw new Error("useGlobalLoading must be used within a GlobalLoadingProvider");
  }
  return context;
}

export interface GlobalLoadingProviderProps {
  readonly children: React.ReactNode;
}

function NavigationEvents({ onNavigate }: { readonly onNavigate: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    onNavigate();
  }, [pathname, searchParams, onNavigate]);

  return null;
}

export function GlobalLoadingProvider({ children }: GlobalLoadingProviderProps) {
  const [isLoading, setIsLoading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [isVisible, setIsVisible] = React.useState(false);

  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = React.useRef<NodeJS.Timeout | null>(null);

  const startLoading = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    setIsVisible(true);
    setIsLoading(true);
    setProgress(15);

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 85) {
          if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
          return 85;
        }
        // Ease the increments as progress grows
        const diff = 85 - prev;
        const step = Math.max(1, Math.floor(diff * 0.15));
        return prev + step;
      });
    }, 150);
  }, []);

  const stopLoading = React.useCallback(() => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    setProgress(100);
    setIsLoading(false);

    timerRef.current = setTimeout(() => {
      setIsVisible(false);
      setProgress(0);
    }, 250);
  }, []);

  // Intercept click on same-origin navigation links to show immediate feedback
  React.useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Ignore hash links, javascript, or external links
      if (
        href.startsWith("#") ||
        href.startsWith("javascript:") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      if (anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.href);
        const currentUrl = new URL(window.location.href);

        // Only trigger for same-origin navigation to a different URL
        if (url.origin === currentUrl.origin) {
          if (url.pathname !== currentUrl.pathname || url.search !== currentUrl.search) {
            startLoading();
          }
        }
      } catch {
        // Ignore invalid URLs
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [startLoading]);

  const contextValue = React.useMemo(
    () => ({
      isLoading,
      startLoading,
      stopLoading,
    }),
    [isLoading, startLoading, stopLoading],
  );

  return (
    <GlobalLoadingContext.Provider value={contextValue}>
      <React.Suspense fallback={null}>
        <NavigationEvents onNavigate={stopLoading} />
      </React.Suspense>
      {children}

      {/* Top Progress Bar */}
      {isVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 left-0 z-[100] h-[2px] overflow-hidden bg-transparent">
          <div
            className="bg-primary h-full transition-[width,opacity] duration-200 ease-out"
            style={{
              width: `${progress}%`,
              opacity: isLoading ? 1 : 0,
            }}
          />
        </div>
      )}

      {/* Floating Status Indicator (Anti-slop, non-blocking, accessible) */}
      {isVisible && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "border-border bg-card/95 text-card-foreground pointer-events-none fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border px-3 py-1.5 backdrop-blur-md transition-[opacity,transform] duration-200",
            isLoading ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}>
          <DotmSquare3 size={16} dotSize={2.5} speed={1.3} className="text-card-foreground" />
          <span className="text-muted-foreground text-xs font-medium tracking-tight">Loading</span>
        </div>
      )}
    </GlobalLoadingContext.Provider>
  );
}
