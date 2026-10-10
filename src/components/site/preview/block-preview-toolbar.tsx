"use client";

import * as React from "react";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlockViewportControls } from "./block-viewport-controls";
import { CliCommand } from "./cli-command";
import { BlockCopyActions } from "./copy-button";
import type { BlockData } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface BlockPreviewToolbarProps {
  readonly block: BlockData;
  readonly cmd?: string;
  readonly activeSize: number;
  readonly onResizePreset: (sizePercent: number) => void;
  readonly className?: string;
}

export function BlockPreviewToolbar({
  block,
  cmd,
  activeSize,
  onResizePreset,
  className = "",
}: BlockPreviewToolbarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap-reverse items-center justify-between gap-3",
        className,
      )}>
      {/* Left controls: Tabs (Preview & Code) + Responsive Viewport size presets */}
      <div className="flex items-center gap-2 flex-1">
        <TabsList variant="default">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>

        <BlockViewportControls
          activeSize={activeSize}
          onResizePreset={onResizePreset}
          blockName={block.name}
        />
      </div>

      {/* Right controls: CLI Command switcher/copy + Action buttons */}
      <div className="flex items-center gap-2 justify-between  flex-1">
        <CliCommand
          name={block.name}
          command={cmd}
          variant="button"
          className=""
        />

        <BlockCopyActions block={block} variant="outline" size="sm" />
      </div>
    </div>
  );
}

export default BlockPreviewToolbar;
