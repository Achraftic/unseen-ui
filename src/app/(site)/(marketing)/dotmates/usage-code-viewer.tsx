"use client";
import { CodeSnippet } from "@/components/features/block-preview/code-snippet";
import type { ExampleData } from "./examples-data";

export interface DotmatesUsageCodeViewerProps {
  example: ExampleData;
  codeHtml?: string;
}

export function DotmatesUsageCodeViewer({ example, codeHtml }: DotmatesUsageCodeViewerProps) {
  return (
    <div className="    lg:col-span-7">
      <CodeSnippet
        code={example.code}
        codeHtml={codeHtml}
        title={example.filename}
        className=" rounded-2xl py-4 px-4 "
        maxHeight="max-h-[350px]"
      />
    </div>
  );
}
