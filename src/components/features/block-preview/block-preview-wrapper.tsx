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
import { VIEWPORT_PRESETS, type ViewportPresetId } from "./viewport-presets";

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

  const [activePreset, setActivePreset] = React.useState<ViewportPresetId>("desktop");
  const [useIframe, setUseIframe] = React.useState<boolean>(false);
  const [reloadKey, setReloadKey] = React.useState<number>(0);
  const [iframeReloadSignal, setIframeReloadSignal] = React.useState<number>(0);

  const handleSelectPreset = React.useCallback((presetId: ViewportPresetId) => {
    setActivePreset(presetId);
    if (presetId !== "desktop") {
      setUseIframe(true);
    }
    // react-resizable-panels v4 accepts percentage ("100%") or pixel ("768px", "390px") strings.
    panelRef.current?.resize(VIEWPORT_PRESETS[presetId].width);
  }, []);

  const handleActivateIframe = React.useCallback(() => {
    setUseIframe(true);
  }, []);

  const handleReload = React.useCallback(() => {
    if (useIframe) {
      setIframeReloadSignal((prev) => prev + 1);
    } else {
      setReloadKey((prev) => prev + 1);
    }
  }, [useIframe]);

  return (
    <Tabs defaultValue="preview" className="w-full space-y-4">
      {/* Title & Badges (rendered only when explicitly requested) */}
      {showTitle && <BlockPreviewHeader block={block} showDetailsLink={showDetailsLink} />}

      {/* Toolbar: Tabs, Viewport Presets, CLI Switcher & Copy Actions */}
      <BlockPreviewToolbar
        block={block}
        cmd={cmd}
        activePreset={activePreset}
        onSelectPreset={handleSelectPreset}
        onReload={handleReload}
      />

      {/* Live Preview Canvas */}
      <TabsContent value="preview" className="mt-3">
        <BlockPreviewCanvas
          blockName={block.name}
          panelRef={panelRef}
          initialPreset={activePreset}
          useIframe={useIframe}
          onActivateIframe={handleActivateIframe}
          onPresetChange={setActivePreset}
          reloadKey={reloadKey}
          iframeReloadSignal={iframeReloadSignal}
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
