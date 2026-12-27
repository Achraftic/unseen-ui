"use client";

import type * as React from "react";
import type { PanelImperativeHandle } from "react-resizable-panels";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { getBlockComponent } from "@/lib/block-components";
import { cn } from "@/lib/utils";

export interface BlockPreviewCanvasProps {
  readonly blockName: string;
  readonly panelRef: React.RefObject<PanelImperativeHandle | null>;
  readonly onResize: (sizePercent: number) => void;
  readonly reloadKey?: number;
  readonly className?: string;
}

export function BlockPreviewCanvas({
  blockName,
  panelRef,
  onResize,
  reloadKey,
  className = "",
}: BlockPreviewCanvasProps) {
  const Component = getBlockComponent(blockName);

  const handlePanelResize = (panelSize: { asPercentage: number; inPixels: number } | number) => {
    const percentage = typeof panelSize === "number" ? panelSize : panelSize?.asPercentage;
    if (typeof percentage === "number" && !Number.isNaN(percentage)) {
      onResize(Math.round(percentage));
    }
  };

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className={cn(
        "inset-control-shadow dark:outline-border relative min-h-[400px] w-full overflow-visible! rounded-md outline! outline-white",
        className,
      )}>
      <ResizablePanel
        id="preview-panel"
        panelRef={panelRef}
        defaultSize={100}
        minSize={30}
        onResize={handlePanelResize}
        className="overflow-visible!">
        <div className="relative flex min-h-[380px] w-full items-center justify-center overflow-visible p-4 sm:p-6 md:p-8">
          {Component ? (
            <Component key={reloadKey} />
          ) : (
            <div className="text-muted-foreground text-xs">Component loading...</div>
          )}
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle className="hover:bg-primary/20" />
      <ResizablePanel id="preview-spacer" defaultSize={0} minSize={0} />
    </ResizablePanelGroup>
  );
}

export default BlockPreviewCanvas;
