"use client";

import * as React from "react";
import type { PanelImperativeHandle } from "react-resizable-panels";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import type { BlockData } from "@/lib/registry";
import { BlockPreviewHeader } from "./block-preview-header";
import { BlockPreviewToolbar } from "./block-preview-toolbar";
import { BlockPreviewCanvas } from "./block-preview-canvas";
import { BlockCodePanel } from "./block-code-panel";
import { BlockUsagePanel } from "./block-usage-panel";

export interface BlockPreviewWrapperProps {
  readonly block: BlockData;
  readonly codeHtml?: string;
  readonly usageHtml?: string;
  readonly showDetailsLink?: boolean;
  readonly showTitle?: boolean;
  readonly cmd?: string;
}

export function BlockPreviewWrapper({
  block,
  codeHtml,
  usageHtml,
  showDetailsLink = true,
  showTitle = false,
  cmd,
}: BlockPreviewWrapperProps) {
  const panelRef = React.useRef<PanelImperativeHandle>(null);
  const [activeSize, setActiveSize] = React.useState<number>(100);
  const [reloadKey, setReloadKey] = React.useState<number>(0);

  const handleResizePreset = (sizePercent: number) => {
    setActiveSize(sizePercent);
    // Crucial for react-resizable-panels: passing a percentage string (e.g. "65%")
    // resizes the panel relative to the container. Numbers are interpreted as pixels.
    panelRef.current?.resize(`${sizePercent}%`);
  };

  const handleReload = () => {
    setReloadKey((prev) => prev + 1);
  };

  return (
    <Tabs defaultValue="preview" className="w-full space-y-4">
      {/* Title & Badges (rendered only when explicitly requested) */}
      {showTitle && <BlockPreviewHeader block={block} showDetailsLink={showDetailsLink} />}

      {/* Toolbar: Tabs, Viewport Presets, CLI Switcher & Copy Actions */}
      <BlockPreviewToolbar
        block={block}
        cmd={cmd}
        activeSize={activeSize}
        onResizePreset={handleResizePreset}
        onReload={handleReload}
      />

      {/* Live Preview Canvas */}
      <TabsContent value="preview" className="mt-3">
        <BlockPreviewCanvas
          blockName={block.name}
          panelRef={panelRef}
          onResize={setActiveSize}
          reloadKey={reloadKey}
        />
      </TabsContent>

      {/* Source Code Panel */}
      <TabsContent value="code" className="mt-3">
        <BlockCodePanel code={block.code} codeHtml={codeHtml} />
      </TabsContent>

      {/* Usage Guide & Component Call Snippets displayed directly at the bottom */}
      <div className="pt-2">
        <BlockUsagePanel block={block} usageHtml={usageHtml} />
      </div>
    </Tabs>
  );
}

export default BlockPreviewWrapper;
