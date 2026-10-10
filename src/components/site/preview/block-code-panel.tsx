"use client";

import * as React from "react";
import { CopyButton } from "./copy-button";
import { cn } from "@/lib/utils";

export interface BlockCodePanelProps {
  readonly code: string;
  readonly codeHtml?: string;
  readonly className?: string;
}

export function BlockCodePanel({
  code,
  codeHtml,
  className = "",
}: BlockCodePanelProps) {
  return (
    <div
      className={cn(
        "preview-card relative rounded-md border border-border bg-muted/20",
        className,
      )}>
      <div className="absolute top-2.5 right-5.5 z-10">
        <CopyButton value={code} variant="ghost" className="bg-muted" size="icon" />
      </div>
      <div className="max-h-[500px] overflow-y-auto">
        {codeHtml ? (
          <div
            className="overflow-x-auto p-4 text-xs leading-relaxed"
            dangerouslySetInnerHTML={{ __html: codeHtml }}
          />
        ) : (
          <pre className="overflow-x-auto p-4 text-foreground text-xs">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}

export default BlockCodePanel;
