"use client";

import * as React from "react";
import Link from "next/link";
import { Monitor, Tablet, Smartphone, Fullscreen, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

  const activePreset = activeSize >= 90 ? "100" : activeSize >= 50 ? "65" : "35";

  return (
    <Tabs value={activePreset} onValueChange={(val) => onResizePreset(Number(val))}>
      <TabsList role="group" aria-label="Viewport size presets" className={cn("", className)}>
        {/* Desktop (100%) */}
        <TabsTrigger
          value="100"
          onClick={() => onResizePreset(100)}
          aria-label="Desktop viewport (100%)"
          className="max-sm:hidden"
          title="Desktop (100%)">
          <Monitor className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Desktop (100%)</span>
        </TabsTrigger>

        {/* Tablet (65%) */}
        <TabsTrigger
          value="65"
          onClick={() => onResizePreset(65)}
          aria-label="Tablet viewport (65%)"
           className="max-sm:hidden"
          title="Tablet (65%)">
          <Tablet className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Tablet (65%)</span>
        </TabsTrigger>

        {/* Mobile (35%) */}
        <TabsTrigger
          value="35"
          onClick={() => onResizePreset(35)}
          aria-label="Mobile viewport (35%)"
           className="max-sm:hidden"
          title="Mobile (35%)">
          <Smartphone className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Mobile (35%)</span>
        </TabsTrigger>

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
      </TabsList>
    </Tabs>
  );
}

export default BlockViewportControls;
