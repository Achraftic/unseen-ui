"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CopyButton, BlockCopyActions } from "./copy-button";
import { CliCommand } from "./cli-command";
import { getBlockComponent } from "@/lib/block-components";
import type { BlockData } from "@/lib/registry";

interface BlockPreviewWrapperProps {
  block: BlockData;
  codeHtml?: string;
  showDetailsLink?: boolean;
}

export function BlockPreviewWrapper({
  block,
  codeHtml,
  showDetailsLink = true,
}: BlockPreviewWrapperProps) {
  const Component = getBlockComponent(block.name);

  return (
    <Tabs defaultValue="preview" className="w-full space-y-4">
      {/* Title */}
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
      </div>

      {/* Row below title: Tabs on left, action buttons on right with space between */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Tabs List (Preview & Code) */}
        <TabsList className="h-8 rounded-lg border border-border/40 bg-muted/70 p-0.5">
          <TabsTrigger
            value="preview"
            className="h-7 rounded-md px-3 font-medium text-muted-foreground text-xs transition-all after:hidden hover:text-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground dark:data-[state=active]:shadow-sm">
            Preview
          </TabsTrigger>
          <TabsTrigger
            value="code"
            className="h-7 rounded-md px-3 font-medium text-muted-foreground text-xs transition-all after:hidden hover:text-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground dark:data-[state=active]:shadow-sm">
            Code
          </TabsTrigger>
        </TabsList>

        <div className="flex items-center gap-2">
          {/* CLI Command Copy */}
          <CliCommand name={block.name} variant="button" className="hidden sm:inline-flex" />

          {/* Open in new tab link with shadcn Button */}
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 px-2.5 text-muted-foreground text-xs hover:text-foreground"
            title="Open preview in new tab">
            <Link href={`/preview/${block.name}`} target="_blank" rel="noreferrer">
              <ExternalLink className="size-3.5" />
              <span className="hidden sm:inline">Preview</span>
            </Link>
          </Button>

          {/* Copy Actions (Code, MD, Prompt) */}
          <BlockCopyActions block={block} variant="outline" size="sm" />
        </div>
      </div>

      {/* Live Preview Panel */}
      <TabsContent value="preview" className="mt-3">
        <div className="preview-card relative flex min-h-[380px] w-full items-center justify-center rounded-2xl border border-border bg-muted/30 p-4 sm:p-8">
          {Component ? (
            <Component />
          ) : (
            <div className="text-muted-foreground text-xs">Component loading...</div>
          )}
        </div>
      </TabsContent>

      {/* Code Panel */}
      <TabsContent value="code" className="mt-3">
        <div className="preview-card relative rounded-2xl border border-border bg-muted/40">
          <div className="absolute top-2.5 right-5.5 z-10">
            <CopyButton value={block.code} variant="ghost" className="bg-muted" size="icon" />
          </div>
          <div className="max-h-[500px] overflow-y-auto">
            {codeHtml ? (
              <div
                className="overflow-x-auto p-4 font-mono text-xs leading-relaxed"
                dangerouslySetInnerHTML={{ __html: codeHtml }}
              />
            ) : (
              <pre className="overflow-x-auto p-4 font-mono text-foreground text-xs">
                <code>{block.code}</code>
              </pre>
            )}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
