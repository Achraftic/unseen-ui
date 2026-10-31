"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { USAGE_EXAMPLES_DATA } from "./examples-data";
import { DotmatesUsagePreview } from "./usage-preview";
import { DotmatesUsageCodeViewer } from "./usage-code-viewer";

export interface DotmatesUsageExamplesProps {
  highlightedCodeMap?: Record<string, string>;
}

export function DotmatesUsageExamples({ highlightedCodeMap = {} }: DotmatesUsageExamplesProps) {
  const [activeTab, setActiveTab] = React.useState<string>("basic");

  const activeExample = React.useMemo(
    () => USAGE_EXAMPLES_DATA.find((ex) => ex.id === activeTab) ?? USAGE_EXAMPLES_DATA[0],
    [activeTab],
  );

  const codeHtml = highlightedCodeMap[activeExample.id];

  return (
    <div className="space-y-6">
      {/* Minimalist Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-foreground text-xl font-medium tracking-tight">Usage</h2>
          <p className="text-muted-foreground text-xs">Preview and code examples.</p>
        </div>

        {/* Tabs List */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList variant="default">
            {USAGE_EXAMPLES_DATA.map((ex) => (
              <TabsTrigger key={ex.id} value={ex.id}>
                {ex.title}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Main Minimalist Split Card: Preview & Real IDE Code */}
      <div className="bg-card grid grid-cols-1 items-stretch gap-4 rounded-3xl p-4 shadow-none sm:p-6 lg:grid-cols-12 inset-control-shadow">
        <DotmatesUsagePreview activeTab={activeTab} />
        <DotmatesUsageCodeViewer example={activeExample} codeHtml={codeHtml} />
      </div>
    </div>
  );
}

export default DotmatesUsageExamples;
