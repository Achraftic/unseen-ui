"use client";

import * as React from "react";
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
    <div className="w-full space-y-4">
      {/* Block Header & Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {showDetailsLink ? (
            <Link
              href={`/${block.category}/${block.name}`}
              className="font-medium text-base text-foreground hover:underline underline-offset-4"
            >
              {block.title}
            </Link>
          ) : (
            <h3 className="font-medium text-lg text-foreground">
              {block.title}
            </h3>
          )}

          <Link
            href={`/${block.category}`}
            className="rounded-md border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground capitalize hover:text-foreground"
          >
            {block.category}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* CLI Command Copy */}
          <CliCommand
            name={block.name}
            variant="button"
            className="hidden sm:inline-flex"
          />

          {/* Open in new tab link with shadcn Button */}
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            title="Open preview in new tab"
          >
            <Link href={`/preview/${block.name}`} target="_blank" rel="noreferrer">
              <ExternalLink className="size-3.5" />
              <span className="hidden sm:inline">Preview</span>
            </Link>
          </Button>

          {/* Copy Actions (Code, MD, Prompt) */}
          <BlockCopyActions block={block} variant="outline" size="sm" />
        </div>
      </div>

      {/* Tabs (Preview & Code) */}
      <Tabs defaultValue="preview" className="w-full">
        <div className="flex items-center justify-between pb-2">
          <TabsList className="h-8  p-0.5">
            <TabsTrigger
              value="preview"
              className="h-7 px-3 text-xs font-medium data-[state=active]:bg-background data-[state=active]:text-foreground shadow-none"
            >
              Preview
            </TabsTrigger>
            <TabsTrigger
              value="code"
              className="h-7 px-3 text-xs font-medium data-[state=active]:bg-background data-[state=active]:text-foreground shadow-none"
            >
              Code
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Live Preview Panel */}
        <TabsContent value="preview" className="mt-3">
          <div className="relative min-h-[380px] w-full flex items-center justify-center rounded-2xl border border-border bg-muted/30 p-4 sm:p-8 preview-card">
            {Component ? (
              <Component />
            ) : (
              <div className="text-xs text-muted-foreground">Component loading...</div>
            )}
          </div>
        </TabsContent>

        {/* Code Panel */}
        <TabsContent value="code" className="mt-3">
          <div className="relative rounded-2xl border border-border bg-muted/40 preview-card">
            <div className="absolute top-2.5 right-5.5 z-10">
              <CopyButton value={block.code} variant="ghost" className="bg-muted" size="icon" />
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {codeHtml ? (
                <div
                  className="overflow-x-auto p-4 text-xs font-mono leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: codeHtml }}
                />
              ) : (
                <pre className="overflow-x-auto p-4 text-xs font-mono text-foreground">
                  <code>{block.code}</code>
                </pre>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
