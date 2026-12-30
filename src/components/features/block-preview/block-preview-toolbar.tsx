"use client";

import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlockViewportControls } from "./block-viewport-controls";
import { CliCommand } from "./cli-command";
import { BlockCopyActions } from "./block-copy-actions";
import type { BlockData } from "@/lib/registry";
import type { ViewportPresetId } from "./viewport-presets";
import { cn } from "@/lib/utils";

export interface BlockPreviewToolbarProps {
  readonly block: BlockData;
  readonly cmd?: string;
  readonly activePreset: ViewportPresetId;
  readonly onSelectPreset: (preset: ViewportPresetId) => void;
  readonly onReload?: () => void;
  readonly className?: string;
}

export function BlockPreviewToolbar({
  block,
  cmd,
  activePreset,
  onSelectPreset,
  onReload,
  className = "",
}: BlockPreviewToolbarProps) {
  return (
    <div className={cn("flex flex-wrap-reverse items-center justify-between gap-3", className)}>
      {/* Left controls: Tabs (Preview & Code) + Responsive Viewport size presets */}
      <div className="flex flex-1 items-center gap-2">
        <TabsList variant="default">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>

        <BlockViewportControls
          activePreset={activePreset}
          onSelectPreset={onSelectPreset}
          blockName={block.name}
          onReload={onReload}
        />
      </div>

      {/* Right controls: CLI Command switcher/copy + Action buttons */}
      <div className="flex flex-1 items-center justify-end gap-2">
        <CliCommand name={block.name} command={cmd} className="basis-full" />

        <BlockCopyActions block={block} />
      </div>
    </div>
  );
}

export default BlockPreviewToolbar;
