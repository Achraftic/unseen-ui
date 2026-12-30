"use client";

import * as React from "react";
import { getBlockComponent } from "@/lib/block-components";
import {
  MIN_PREVIEW_HEIGHT,
  PREVIEW_MESSAGE_TYPES,
  clampPreviewHeight,
} from "@/components/features/block-preview/viewport-presets";

export interface EmbedPreviewClientProps {
  readonly name: string;
}

export function EmbedPreviewClient({ name }: EmbedPreviewClientProps) {
  const [reloadKey, setReloadKey] = React.useState(0);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const lastHeightRef = React.useRef<number>(0);

  const Component = getBlockComponent(name);

  // Sync rendered content height to parent preview canvas without resize feedback loops.
  React.useEffect(() => {
    const node = contentRef.current;
    if (!node || typeof window === "undefined" || window.parent === window) {
      return;
    }

    let rafId = 0;
    let lastWidth = Math.round(node.getBoundingClientRect().width);
    let lastPostAt = 0;

    const reportHeight = () => {
      rafId = 0;
      const rect = node.getBoundingClientRect();
      const width = Math.round(rect.width);
      const measured = Math.ceil(rect.height);
      const nextHeight = clampPreviewHeight(measured);
      const widthChanged = Math.abs(width - lastWidth) >= 2;
      const now = Date.now();

      // Prevent infinite growth loops for blocks with `min-h-screen` where
      // updating the iframe height immediately increases `100vh` + wrapper padding.
      if (
        !widthChanged &&
        lastHeightRef.current > 0 &&
        nextHeight > lastHeightRef.current &&
        now - lastPostAt < 180 &&
        nextHeight - lastHeightRef.current <= 96
      ) {
        return;
      }

      if (!widthChanged && Math.abs(nextHeight - lastHeightRef.current) < 2) {
        return;
      }

      lastWidth = width;
      lastHeightRef.current = nextHeight;
      lastPostAt = now;
      window.parent.postMessage(
        {
          type: PREVIEW_MESSAGE_TYPES.height,
          name,
          height: nextHeight,
        },
        window.location.origin,
      );
    };

    const scheduleReport = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(reportHeight);
    };

    scheduleReport();

    const observer = new ResizeObserver(scheduleReport);
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [name]);

  // Listen for same-origin reload and theme sync commands from the parent preview wrapper.
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) {
        return;
      }

      const data = event.data as {
        type?: string;
        name?: string;
        theme?: "dark" | "light";
      } | null;

      if (!data || typeof data.type !== "string") return;

      if (data.type === PREVIEW_MESSAGE_TYPES.reload && data.name === name) {
        setReloadKey((prev) => prev + 1);
      }

      if (data.type === PREVIEW_MESSAGE_TYPES.theme && data.theme) {
        const isDark = data.theme === "dark";
        document.documentElement.classList.toggle("dark", isDark);
        document.documentElement.style.colorScheme = isDark ? "dark" : "light";
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [name]);

  if (!Component) {
    return (
      <div className="text-muted-foreground flex min-h-[380px] w-full items-center justify-center p-6 text-center text-xs">
        Component &quot;{name}&quot; could not be loaded.
      </div>
    );
  }

  return (
    <div
      ref={contentRef}
      style={{ minHeight: MIN_PREVIEW_HEIGHT }}
      className="relative flex w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Component key={reloadKey} />
    </div>
  );
}

export default EmbedPreviewClient;
