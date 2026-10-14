"use client";

import * as React from "react";
import { CodeSnippet } from "@/components/site/preview/code-snippet";
import type { ExampleData } from "./examples-data";

export interface DotmatesUsageCodeViewerProps {
  example: ExampleData;
  codeHtml?: string;
}

export function DotmatesUsageCodeViewer({ example, codeHtml }: DotmatesUsageCodeViewerProps) {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-muted/30 p-2 sm:p-3 lg:col-span-7">
      <CodeSnippet
        code={example.code}
        codeHtml={codeHtml}
        title={example.filename}
        className="w-full border-border/60 bg-background/50"
        maxHeight="max-h-[350px]"
      />
    </div>
  );
}
