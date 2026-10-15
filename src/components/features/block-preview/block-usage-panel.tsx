"use client";

import * as React from "react";
import { CodeSnippet } from "./code-snippet";
import type { BlockData } from "@/lib/registry";
import { generateBasicUsageCode, extractBlockProps } from "@/lib/block-usage";
import { cn } from "@/lib/utils";

export interface BlockUsagePanelProps {
  readonly block: BlockData;
  readonly usageHtml?: string;
  readonly className?: string;
}

export function BlockUsagePanel({ block, usageHtml, className = "" }: BlockUsagePanelProps) {
  const usageCode = React.useMemo(() => generateBasicUsageCode(block), [block]);
  const props = React.useMemo(() => extractBlockProps(block.code), [block.code]);

  return (
    <div className={cn("space-y-4 pt-1", className)}>
      <h2 className="font-medium text-base text-foreground tracking-tight">Usage</h2>
      {/* Code card: Example of calling the component */}
      <CodeSnippet code={usageCode} codeHtml={usageHtml} />

      {/* Props Section */}
      {props.length > 0 && (
        <div className="space-y-3 pt-1">
          <h3 className="font-medium text-base text-foreground tracking-tight">Props</h3>
          <div className="overflow-x-auto rounded-md border border-border bg-muted/10">
            <table className="w-full text-left text-sm">
              <thead className="border-border border-b bg-muted/30 text-muted-foreground">
                <tr>
                  <th scope="col" className="px-3.5 py-2.5 font-medium">
                    Prop
                  </th>
                  <th scope="col" className="px-3.5 py-2.5 font-medium">
                    Type
                  </th>
                  <th scope="col" className="px-3.5 py-2.5 font-medium">
                    Required
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {props.map((p) => (
                  <tr key={p.name} className="hover:bg-muted/20">
                    <td className="px-3.5 py-2.5 font-medium font-mono text-foreground/90">
                      {p.name}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-muted-foreground">{p.type}</td>
                    <td className="px-3.5 py-2.5">
                      {p.optional ? (
                        <span className="text-muted-foreground">No</span>
                      ) : (
                        <span className="font-medium text-foreground">Yes</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default BlockUsagePanel;
