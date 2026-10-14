"use client";

import * as React from "react";
import { CopyButton } from "./copy-button";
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

  const hasDependencies =
    (block.registryDependencies && block.registryDependencies.length > 0) ||
    (block.dependencies && block.dependencies.length > 0);

  return (
    <div className={cn("space-y-6 pt-1", className)}>
      {/* Code card: Example of calling the component */}
      <div className="preview-card relative rounded-md border border-border bg-muted/20">
        <div className="absolute top-2.5 right-5.5 z-10">
          <CopyButton value={usageCode} variant="ghost" className="bg-muted" size="icon" />
        </div>
        <div className="max-h-[500px] overflow-y-auto">
          {usageHtml ? (
            <div
              className="overflow-x-auto p-4 text-sm leading-relaxed [&_.shiki]:bg-transparent [&_.shiki]:p-0 [&_pre]:bg-transparent [&_pre]:p-0"
              dangerouslySetInnerHTML={{ __html: usageHtml }}
            />
          ) : (
            <pre className="overflow-x-auto p-4 font-mono text-foreground text-sm leading-relaxed">
              <code>{usageCode}</code>
            </pre>
          )}
        </div>
      </div>

      {/* Dependencies Section */}
      {hasDependencies && (
        <div className="space-y-3 pt-1">
          <h4 className="font-medium text-base text-foreground tracking-tight">Dependencies</h4>
          <div className="flex flex-wrap gap-2">
            {block.registryDependencies.map((dep) => (
              <span
                key={dep}
                className="rounded-md border border-border/80 bg-muted/60 px-2.5 py-1 font-mono text-foreground/80 text-sm">
                ui/{dep}
              </span>
            ))}
            {block.dependencies.map((pkg) => (
              <span
                key={pkg}
                className="rounded-md border border-border/80 bg-muted/40 px-2.5 py-1 font-mono text-muted-foreground text-sm">
                {pkg}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Props Section */}
      {props.length > 0 && (
        <div className="space-y-3 pt-1">
          <h4 className="font-medium text-base text-foreground tracking-tight">Props</h4>
          <div className="overflow-x-auto rounded-md border border-border bg-muted/10">
            <table className="w-full text-left text-sm">
              <thead className="border-border border-b bg-muted/30 text-muted-foreground">
                <tr>
                  <th className="px-3.5 py-2.5 font-medium">Prop</th>
                  <th className="px-3.5 py-2.5 font-medium">Type</th>
                  <th className="px-3.5 py-2.5 font-medium">Required</th>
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
