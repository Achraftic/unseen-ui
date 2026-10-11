"use client";

import Link from "next/link";
import { Monitor, Tablet, Smartphone, Fullscreen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export interface BlockViewportControlsProps {
  readonly activeSize: number;
  readonly onResizePreset: (sizePercent: number) => void;
  readonly blockName: string;
  readonly className?: string;
}

export function BlockViewportControls({
  activeSize,
  onResizePreset,
  blockName,
  className = "",
}: BlockViewportControlsProps) {
  return (
    <div
      className={cn("flex items-center rounded-md border border-border bg-muted p-0.5", className)}>
      {/* Desktop (100%) */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onResizePreset(100)}
        className={cn(
          "size-7 rounded-sm transition-colors max-sm:hidden",
          activeSize >= 90
            ? "bg-background font-medium text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
        title="Desktop (100%)">
        <Monitor className="size-3.5" />
        <span className="sr-only">Desktop (100%)</span>
      </Button>

      {/* Tablet (65%) */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onResizePreset(65)}
        className={cn(
          "size-7 rounded-sm transition-colors max-sm:hidden",
          activeSize >= 50 && activeSize < 90
            ? "bg-background font-medium text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
        title="Tablet (65%)">
        <Tablet className="size-3.5" />
        <span className="sr-only">Tablet (65%)</span>
      </Button>

      {/* Mobile (35%) */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onResizePreset(35)}
        className={cn(
          "size-7 rounded-sm transition-colors max-sm:hidden",
          activeSize < 50
            ? "bg-background font-medium text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
        title="Mobile (35%)">
        <Smartphone className="size-3.5" />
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
        <Link href={`/preview/${blockName}`} target="_blank" rel="noreferrer">
          <Fullscreen className="size-3.5" />
          <span className="sr-only">Open fullscreen preview</span>
        </Link>
      </Button>
    </div>
  );
}

export default BlockViewportControls;
