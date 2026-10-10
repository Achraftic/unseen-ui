"use client";

import * as React from "react";
import Link from "next/link";
import { Monitor, Tablet, Smartphone, Fullscreen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PanelImperativeHandle } from "react-resizable-panels";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { CopyButton, BlockCopyActions } from "./copy-button";
import { CliCommand } from "./cli-command";
import { getBlockComponent } from "@/lib/block-components";
import type { BlockData } from "@/lib/registry";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export interface BlockPreviewWrapperProps {
  readonly block: BlockData;
  readonly codeHtml?: string;
  readonly showDetailsLink?: boolean;
}

export function BlockPreviewWrapper({
  block,
  codeHtml,
  showDetailsLink = true,
}: BlockPreviewWrapperProps) {
  const Component = getBlockComponent(block.name);
  const panelRef = React.useRef<PanelImperativeHandle>(null);
  const [activeSize, setActiveSize] = React.useState<number>(100);

  const handleResizePreset = (sizePercent: number) => {
    setActiveSize(sizePercent);
    panelRef.current?.resize(sizePercent);
  };

  return (
    <Tabs defaultValue="preview" className="w-full space-y-4">
      {/* Title & Badges */}
      <div className="flex items-center gap-2.5">
        {showDetailsLink ? (
          <Link
            href={`/${block.category}/${block.name}`}
            className="font-medium text-base text-foreground underline-offset-4 hover:underline">
            {block.title}
          </Link>
        ) : (
          <h3 className="font-medium text-foreground text-lg">{block.title}</h3>
        )}
        {block.isNew && (
          <span className="rounded-full border border-border bg-muted/60 px-2 py-0.5 font-medium text-[10px] text-foreground uppercase tracking-wide">
            New
          </span>
        )}
      </div>

      {/* Row below title: Tabs & Viewport toggles on left, action buttons on right */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {/* Tabs List (Preview & Code) */}
          <TabsList variant="default">
            <TabsTrigger className="border-none   data-[state=active]:bg-background" value="preview">
              Preview
            </TabsTrigger>
            <TabsTrigger className="border-none data-[state=active]:bg-background" value="code">
              Code
            </TabsTrigger>
          </TabsList>

          {/* Viewport size toggles for responsive testing */}
          <div className="hidden items-center rounded-md border border-border bg-muted p-0.5 sm:flex">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleResizePreset(100)}
              className={cn(
                "size-7 rounded-md",
                activeSize >= 90 && "bg-background shadow-xs text-foreground shadow-xs",
              )}
              title="Desktop (100%)">
              <Monitor className="size-3.5" />
              <span className="sr-only">Desktop (100%)</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleResizePreset(65)}
              className={cn(
                "size-7 rounded-md",
                activeSize >= 50 && activeSize < 90 && "bg-background text-foreground shadow-xs",
              )}
              title="Tablet (65%)">
              <Tablet className="size-3.5" />
              <span className="sr-only">Tablet (65%)</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleResizePreset(35)}
              className={cn(
                "size-7 rounded-md",
                activeSize < 50 && "bg-background text-foreground shadow-xs",
              )}
              title="Mobile (35%)">
              <Smartphone className="size-3.5" />
              <span className="sr-only">Mobile (35%)</span>
            </Button>
            <Separator orientation="vertical" className="mx-1 data-[orientation=vertical]:h-4" />
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-7 rounded-md text-muted-foreground hover:text-foreground"
              title="Open fullscreen preview">
              <Link href={`/preview/${block.name}`} target="_blank" rel="noreferrer">
                <Fullscreen className="size-3.5" />
                <span className="sr-only">Open fullscreen preview</span>
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* CLI Command Copy */}
          <CliCommand name={block.name} variant="button" className="hidden sm:inline-flex" />

          {/* Copy Actions (Code, MD, Prompt) */}
          <BlockCopyActions block={block} variant="outline" size="sm" />
        </div>
      </div>

      {/* Live Preview Panel with Resizable Canvas */}
      <TabsContent value="preview" className="mt-3">
        <ResizablePanelGroup
          orientation="horizontal"
          className="preview-card relative min-h-[400px] w-full rounded-md">
          <ResizablePanel
            panelRef={panelRef}
            defaultSize="100%"
            minSize="30%"
            onResize={(size) => {
              if (typeof size === "number") {
                setActiveSize(Math.round(size));
              } else if (size && typeof (size as any).asPercentage === "number") {
                setActiveSize(Math.round((size as any).asPercentage));
              }
            }}>
            <div className="flex min-h-[380px] w-full items-center justify-center overflow-x-auto p-4 sm:p-8">
              {Component ? (
                <Component />
              ) : (
                <div className="text-muted-foreground text-xs">Component loading...</div>
              )}
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle className="hover:bg-primary/20" />
          <ResizablePanel defaultSize="0%" minSize="0%" />
        </ResizablePanelGroup>
      </TabsContent>

      {/* Code Panel */}
      <TabsContent value="code" className="mt-3">
        <div className="preview-card relative rounded-md border border-border bg-muted/20">
          <div className="absolute top-2.5 right-5.5 z-10">
            <CopyButton value={block.code} variant="ghost" className="bg-muted" size="icon" />
          </div>
          <div className="max-h-[500px] overflow-y-auto">
            {codeHtml ? (
              <div
                className="overflow-x-auto p-4 text-xs leading-relaxed"
                dangerouslySetInnerHTML={{ __html: codeHtml }}
              />
            ) : (
              <pre className="overflow-x-auto p-4 text-foreground text-xs">
                <code>{block.code}</code>
              </pre>
            )}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
