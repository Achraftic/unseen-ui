"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExampleData } from "./examples-data";

export interface DotmatesUsageCodeViewerProps {
  example: ExampleData;
  codeHtml?: string;
}

export function DotmatesUsageCodeViewer({ example, codeHtml }: DotmatesUsageCodeViewerProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(example.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-muted/30 p-3 sm:p-4 lg:col-span-7">
      <div className="flex items-center justify-between pb-2.5">
        <span className="font-mono text-[11px] text-muted-foreground">{example.filename}</span>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopyCode}
          className="h-6 gap-1 px-2 text-[11px] text-muted-foreground hover:text-foreground"
          title="Copy code">
          {copied ? (
            <>
              <Check className="size-3 text-success" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>Copy</span>
            </>
          )}
        </Button>
      </div>

      {/* IDE Syntax Highlighted Content */}
      <div className="min-h-[160px] overflow-x-auto rounded-xl bg-background/60 p-3 font-mono text-[11.5px] leading-relaxed">
        {codeHtml ? (
          <div
            className="[&_.shiki]:bg-transparent [&_pre]:bg-transparent [&_pre]:p-0"
            dangerouslySetInnerHTML={{ __html: codeHtml }}
          />
        ) : (
          <pre className="text-foreground">
            <code>{example.code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
