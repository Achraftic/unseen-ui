"use client";

import * as React from "react";
import Link from "next/link";
import { Monitor, Tablet, Smartphone, Fullscreen, RotateCw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { VIEWPORT_PRESETS, type ViewportPresetId } from "./viewport-presets";

const VIEWPORT_TAB_SPRING = {
  type: "spring",
  stiffness: 500,
  damping: 38,
  mass: 0.8,
} as const;

export interface BlockViewportControlsProps {
  readonly activePreset: ViewportPresetId;
  readonly onSelectPreset: (preset: ViewportPresetId) => void;
  readonly blockName: string;
  readonly onReload?: () => void;
  readonly className?: string;
}

const PRESET_ITEMS: ReadonlyArray<{
  readonly id: ViewportPresetId;
  readonly Icon: typeof Monitor;
}> = [
  { id: "desktop", Icon: Monitor },
  { id: "tablet", Icon: Tablet },
  { id: "mobile", Icon: Smartphone },
];

export function BlockViewportControls({
  activePreset,
  onSelectPreset,
  blockName,
  onReload,
  className = "",
}: BlockViewportControlsProps) {
  const [isReloading, setIsReloading] = React.useState(false);
  const prefetchedHrefRef = React.useRef<string | null>(null);
  const indicatorLayoutId = React.useId();
  const prefersReducedMotion = useReducedMotion();

  const prefetchEmbed = React.useCallback(() => {
    const href = `/preview/${blockName}/embed`;
    if (prefetchedHrefRef.current === href || typeof document === "undefined") {
      return;
    }

    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) {
      return;
    }

    prefetchedHrefRef.current = href;
    if (document.querySelector(`link[rel="prefetch"][href="${href}"]`)) {
      return;
    }

    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "document";
    link.href = href;
    document.head.appendChild(link);
  }, [blockName]);

  const handleReload = () => {
    setIsReloading(true);
    onReload?.();
    setTimeout(() => setIsReloading(false), 450);
  };

  const handlePresetChange = (value: string) => {
    if (value === "desktop" || value === "tablet" || value === "mobile") {
      onSelectPreset(value);
    }
  };

  return (
    <div className={cn("control-track inline-flex h-9 items-center", className)}>
      <ToggleGroup
        type="single"
        spacing={1}
        value={activePreset}
        onValueChange={handlePresetChange}
        aria-label="Viewport breakpoint presets"
        className="gap-0.5 max-sm:hidden">
        {PRESET_ITEMS.map(({ id, Icon }) => {
          const preset = VIEWPORT_PRESETS[id];
          const isActive = activePreset === id;
          return (
            <ToggleGroupItem
              key={id}
              value={id}
              aria-label={preset.label}
              title={preset.label}
              onPointerEnter={id !== "desktop" ? prefetchEmbed : undefined}
              onFocus={id !== "desktop" ? prefetchEmbed : undefined}
              className={cn(
                "text-muted-foreground hover:text-foreground relative isolate size-7 rounded-sm border border-transparent bg-transparent p-0 transition-colors",
                "hover:bg-transparent data-[state=on]:bg-transparent",
                "data-[state=on]:text-foreground dark:data-[state=on]:text-card-foreground",
              )}>
              {isActive && (
                <motion.span
                  layoutId={`${indicatorLayoutId}-indicator`}
                  aria-hidden="true"
                  transition={prefersReducedMotion ? { duration: 0 } : VIEWPORT_TAB_SPRING}
                  className="control-active pointer-events-none absolute inset-0 -z-10"
                />
              )}
              <Icon className="size-3.5" aria-hidden="true" />
              <span className="sr-only">{preset.label}</span>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>

      <Separator
        orientation="vertical"
        className="mx-1 data-[orientation=vertical]:h-4 max-sm:hidden"
      />

      {/* Fullscreen Preview */}
      <Button
        asChild
        variant="ghost"
        size="icon"
        className="text-muted-foreground hover:text-foreground size-7 rounded-sm"
        title="Open fullscreen preview">
        <Link
          href={`/preview/${blockName}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Open fullscreen preview">
          <Fullscreen className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Open fullscreen preview</span>
        </Link>
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleReload}
        disabled={isReloading}
        aria-busy={isReloading}
        aria-label="Reload component preview"
        className="text-muted-foreground hover:text-foreground size-7 rounded-sm active:scale-95"
        title="Reload component">
        <RotateCw
          aria-hidden="true"
          className={cn(
            "size-3.5 transition-transform duration-300",
            isReloading && "animate-spin",
          )}
        />
        <span className="sr-only">Reload component</span>
      </Button>
    </div>
  );
}

export default BlockViewportControls;
