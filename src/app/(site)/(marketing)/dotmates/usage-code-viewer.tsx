"use client";
import { CodeSnippet } from "@/components/features/block-preview/code-snippet";
import type { ExampleData } from "./examples-data";

export interface DotmatesUsageCodeViewerProps {
  example: ExampleData;
  codeHtml?: string;
}

export function DotmatesUsageCodeViewer({ example, codeHtml }: DotmatesUsageCodeViewerProps) {
  return (
    <div className="bg-muted/30 flex flex-col justify-between overflow-hidden rounded-2xl p-2 sm:p-3 lg:col-span-7">
      <CodeSnippet
        code={example.code}
        codeHtml={codeHtml}
        title={example.filename}
        className="border-border/60 bg-background/50 w-full"
        maxHeight="max-h-[350px]"
      />
    </div>
  );
}
