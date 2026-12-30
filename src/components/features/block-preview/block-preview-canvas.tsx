"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import type { PanelImperativeHandle } from "react-resizable-panels";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Skeleton } from "@/components/ui/skeleton";
import { getBlockComponent } from "@/lib/block-components";
import { cn } from "@/lib/utils";
import {
  DESKTOP_THRESHOLD_PERCENT,
  MIN_PREVIEW_HEIGHT,
  PREVIEW_MESSAGE_TYPES,
  VIEWPORT_PRESETS,
  clampPreviewHeight,
  getActivePreset,
  type ViewportPresetId,
} from "./viewport-presets";

export interface BlockPreviewCanvasProps {
  readonly blockName: string;
  readonly panelRef: React.RefObject<PanelImperativeHandle | null>;
  readonly initialPreset?: ViewportPresetId;
  readonly useIframe: boolean;
  readonly onActivateIframe: () => void;
  readonly onPresetChange: (preset: ViewportPresetId) => void;
  readonly reloadKey?: number;
  readonly iframeReloadSignal?: number;
  readonly className?: string;
}

export function BlockPreviewCanvas({
  blockName,
  panelRef,
  initialPreset = "desktop",
  useIframe,
  onActivateIframe,
  onPresetChange,
  reloadKey = 0,
  iframeReloadSignal = 0,
  className = "",
}: BlockPreviewCanvasProps) {
  const { resolvedTheme } = useTheme();
  const Component = getBlockComponent(blockName);

  const inlineRef = React.useRef<HTMLDivElement>(null);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);
  const initialHeightRef = React.useRef<number>(MIN_PREVIEW_HEIGHT);
  const lastPresetRef = React.useRef<ViewportPresetId>(initialPreset);
  const [mountPreset] = React.useState<ViewportPresetId>(initialPreset);

  const [isIframeLoaded, setIsIframeLoaded] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const [iframeFallbackKey, setIframeFallbackKey] = React.useState(0);

  // Track last inline height so switching to the iframe does not cause a height jump.
  React.useLayoutEffect(() => {
    if (!useIframe && inlineRef.current) {
      const measured = Math.ceil(inlineRef.current.getBoundingClientRect().height);
      initialHeightRef.current = clampPreviewHeight(measured);
    }
  });

  // Reset iframe loaded state if blockName changes.
  React.useEffect(() => {
    setIsIframeLoaded(false);
  }, [blockName]);

  // Guard against pointer events being swallowed by the iframe while dragging left.
  React.useEffect(() => {
    if (!isDragging) return;
    const stopDragging = () => setIsDragging(false);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    return () => {
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, [isDragging]);

  // Sync height updates posted from the same-origin embed iframe directly to DOM style.
  React.useEffect(() => {
    if (!useIframe) return;

    const handleMessage = (event: MessageEvent) => {
      const iframe = iframeRef.current;
      if (
        !iframe ||
        event.origin !== window.location.origin ||
        event.source !== iframe.contentWindow
      ) {
        return;
      }

      const data = event.data as {
        type?: string;
        name?: string;
        height?: number;
      } | null;

      if (
        !data ||
        data.type !== PREVIEW_MESSAGE_TYPES.height ||
        data.name !== blockName ||
        typeof data.height !== "number"
      ) {
        return;
      }

      iframe.style.height = `${clampPreviewHeight(data.height)}px`;
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [useIframe, blockName]);

  // Push live theme changes to the mounted iframe without reloading it.
  const syncThemeToIframe = React.useCallback((theme: string | undefined) => {
    const iframe = iframeRef.current;
    if (!iframe || !theme) return;
    const normalized = theme === "dark" ? "dark" : "light";

    try {
      const doc = iframe.contentDocument;
      if (doc?.documentElement) {
        doc.documentElement.classList.toggle("dark", normalized === "dark");
        doc.documentElement.style.colorScheme = normalized;
      }
    } catch {
      // Fallback to postMessage below.
    }

    iframe.contentWindow?.postMessage(
      {
        type: PREVIEW_MESSAGE_TYPES.theme,
        theme: normalized,
      },
      window.location.origin,
    );
  }, []);

  React.useEffect(() => {
    if (useIframe && isIframeLoaded) {
      syncThemeToIframe(resolvedTheme);
    }
  }, [useIframe, isIframeLoaded, resolvedTheme, syncThemeToIframe]);

  // Trigger zero-reload reset inside the iframe when Reload is clicked.
  const prevReloadSignalRef = React.useRef(iframeReloadSignal);
  React.useEffect(() => {
    if (iframeReloadSignal === prevReloadSignalRef.current) return;
    prevReloadSignalRef.current = iframeReloadSignal;
    if (!useIframe) return;

    if (isIframeLoaded && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        {
          type: PREVIEW_MESSAGE_TYPES.reload,
          name: blockName,
        },
        window.location.origin,
      );
    } else {
      setIframeFallbackKey((prev) => prev + 1);
    }
  }, [iframeReloadSignal, useIframe, isIframeLoaded, blockName]);

  const handlePanelResize = (panelSize: { asPercentage: number; inPixels: number } | number) => {
    const percentage = typeof panelSize === "number" ? panelSize : panelSize?.asPercentage;
    const inPixels = typeof panelSize === "number" ? 0 : panelSize?.inPixels;

    if (
      typeof percentage !== "number" ||
      Number.isNaN(percentage) ||
      percentage <= 0 ||
      inPixels <= 0
    ) {
      return;
    }

    const isBelowDesktop = percentage < DESKTOP_THRESHOLD_PERCENT;

    if (isBelowDesktop && !useIframe) {
      onActivateIframe();
    }

    const nextPreset = getActivePreset(inPixels, percentage);
    if (nextPreset !== lastPresetRef.current) {
      lastPresetRef.current = nextPreset;
      onPresetChange(nextPreset);
    }
  };

  const handleIframeLoad = () => {
    setIsIframeLoaded(true);
    syncThemeToIframe(resolvedTheme);
  };

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className={cn(
        "inset-control-shadow dark:outline-border relative min-h-[400px] w-full rounded-md outline! outline-white",
        useIframe ? "overflow-hidden" : "overflow-visible!",
        className,
      )}>
      <ResizablePanel
        id="preview-panel"
        panelRef={panelRef}
        defaultSize={VIEWPORT_PRESETS[mountPreset].width}
        minSize="320px"
        onResize={handlePanelResize}
        className={cn(
          "relative",
          useIframe ? "bg-background overflow-hidden" : "overflow-visible!",
        )}>
        {useIframe ? (
          <div className="relative w-full" style={{ minHeight: MIN_PREVIEW_HEIGHT }}>
            {!isIframeLoaded && (
              <div
                aria-hidden="true"
                className="bg-background absolute inset-0 z-10 flex items-center justify-center p-6">
                <Skeleton className="h-full min-h-[320px] w-full rounded-xl" />
              </div>
            )}
            <iframe
              key={`${blockName}-${iframeFallbackKey}`}
              ref={iframeRef}
              src={`/preview/${blockName}/embed`}
              title={`${blockName} responsive preview`}
              loading="eager"
              onLoad={handleIframeLoad}
              style={{ height: initialHeightRef.current, minHeight: MIN_PREVIEW_HEIGHT }}
              className={cn(
                "bg-background block w-full border-0 transition-opacity duration-150",
                isIframeLoaded ? "opacity-100" : "opacity-0",
                isDragging && "pointer-events-none select-none",
              )}
            />
          </div>
        ) : (
          <div
            ref={inlineRef}
            className="relative flex min-h-[380px] w-full items-center justify-center overflow-visible p-4 sm:p-6 md:p-8">
            {Component ? (
              <Component key={reloadKey} />
            ) : (
              <div className="text-muted-foreground text-xs">Component loading...</div>
            )}
          </div>
        )}
      </ResizablePanel>
      <ResizableHandle
        withHandle
        onPointerDown={() => setIsDragging(true)}
        className="hover:bg-primary/20 max-sm:hidden"
      />
      <ResizablePanel id="preview-spacer" defaultSize="0%" minSize="0%" />
    </ResizablePanelGroup>
  );
}

export default BlockPreviewCanvas;
