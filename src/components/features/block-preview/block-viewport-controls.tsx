"use client";

import * as React from "react";
import Link from "next/link";
import { Monitor, Tablet, Smartphone, Fullscreen, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export interface BlockViewportControlsProps {
  readonly activeSize: number;
  readonly onResizePreset: (sizePercent: number) => void;
  readonly blockName: string;
  readonly onReload?: () => void;
  readonly className?: string;
}

export function BlockViewportControls({
  activeSize,
  onResizePreset,
  blockName,
  onReload,
  className = "",
}: BlockViewportControlsProps) {
  const [isReloading, setIsReloading] = React.useState(false);

  const handleReload = () => {
    setIsReloading(true);
    onReload?.();
    setTimeout(() => setIsReloading(false), 450);
  };

  return (
    <div
      role="group"
      aria-label="Viewport size presets"
      className={cn("flex items-center rounded-md border border-border bg-muted p-0.5", className)}>
      {/* Desktop (100%) */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onResizePreset(100)}
        aria-pressed={activeSize >= 90}
        aria-label="Desktop viewport (100%)"
        className={cn(
          "size-7 rounded-sm transition-colors max-sm:hidden",
          activeSize >= 90
            ? "bg-card font-medium text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
        title="Desktop (100%)">
        <Monitor className="size-3.5" aria-hidden="true" />
        <span className="sr-only">Desktop (100%)</span>
      </Button>

      {/* Tablet (65%) */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onResizePreset(65)}
        aria-pressed={activeSize >= 50 && activeSize < 90}
        aria-label="Tablet viewport (65%)"
        className={cn(
          "size-7 rounded-sm transition-colors max-sm:hidden",
          activeSize >= 50 && activeSize < 90
            ? "bg-card font-medium text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
        title="Tablet (65%)">
        <Tablet className="size-3.5" aria-hidden="true" />
        <span className="sr-only">Tablet (65%)</span>
      </Button>

      {/* Mobile (35%) */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onResizePreset(35)}
        aria-pressed={activeSize < 50}
        aria-label="Mobile viewport (35%)"
        className={cn(
          "size-7 rounded-sm transition-colors max-sm:hidden",
          activeSize < 50
            ? "bg-background font-medium text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
        title="Mobile (35%)">
        <Smartphone className="size-3.5" aria-hidden="true" />
        <span className="sr-only">Mobile (35%)</span>
      </Button>

      <Separator
        orientation="vertical"
        className="mx-1 data-[orientation=vertical]:h-4 max-sm:hidden"
      />

      {/* Fullscreen Preview */}
      <Button
        asChild
        variant="ghost"
        size="icon"
        className="size-7 rounded-sm text-muted-foreground hover:text-foreground"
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
        className="size-7 rounded-sm text-muted-foreground hover:text-foreground active:scale-95"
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
