"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Pip, Bea, Juno, Nova, Otto, Rex } from "@/components/dotmates";
import { Button } from "@/components/ui/button";
import { USAGE_EXAMPLES_DATA } from "./examples-data";
import { cn } from "@/lib/utils";

export interface DotmatesUsageExamplesProps {
  highlightedCodeMap?: Record<string, string>;
}

export function DotmatesUsageExamples({ highlightedCodeMap = {} }: DotmatesUsageExamplesProps) {
  const [activeTab, setActiveTab] = React.useState<string>("basic");
  const [copied, setCopied] = React.useState(false);

  const activeExample = React.useMemo(
    () => USAGE_EXAMPLES_DATA.find((ex) => ex.id === activeTab) ?? USAGE_EXAMPLES_DATA[0],
    [activeTab]
  );

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeExample.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeHtml = highlightedCodeMap[activeExample.id];

  return (
    <div className="space-y-6 pt-6">
      {/* Minimalist Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="font-medium text-foreground text-xl tracking-tight">Usage</h2>
          <p className="text-muted-foreground text-xs">Preview and code examples.</p>
        </div>

        {/* Minimalist Tabs */}
        <div className="inline-flex items-center gap-1 rounded-xl bg-muted/40 p-1">
          {USAGE_EXAMPLES_DATA.map((ex) => {
            const isActive = activeTab === ex.id;
            return (
              <Button
                key={ex.id}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(ex.id)}
                className={cn(
                  "h-7 rounded-lg px-2.5 font-medium text-xs shadow-none transition-all",
                  isActive
                    ? "bg-card text-foreground shadow-none"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {ex.title}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Main Minimalist Split Card: Preview & Real IDE Code */}
      <div className="grid grid-cols-1 items-stretch gap-4 rounded-3xl bg-card p-4 shadow-none sm:p-6 lg:grid-cols-12">
        {/* Left: Clean Minimalist Preview */}
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl bg-muted/20 p-6 lg:col-span-5">
          {activeTab === "basic" && (
            <div className="flex items-center gap-3.5">
              <div className="transition-transform duration-200 hover:scale-105">
                <Pip size={52} title="Pip Profile" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="font-medium text-foreground text-sm">Pip</span>
                <p className="text-muted-foreground text-xs">Explorer</p>
              </div>
            </div>
          )}

          {activeTab === "expressions" && (
            <div className="flex flex-col items-center gap-2">
              <div className="transition-transform duration-200 hover:scale-110">
                <Bea
                  size={64}
                  color="#8B5CF6"
                  face={{ eyes: "wink", mouth: "grin" }}
                  title="Bea Expression"
                />
              </div>
              <span className="text-[11px] text-muted-foreground">Bea · #8B5CF6</span>
            </div>
          )}

          {activeTab === "stack" && (
            <div className="flex items-center -space-x-3">
              <div className="relative rounded-full ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
                <Pip size={44} />
              </div>
              <div className="relative rounded-full ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
                <Juno size={44} />
              </div>
              <div className="relative rounded-full ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
                <Nova size={44} />
              </div>
              <div className="relative rounded-full ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
                <Otto size={44} />
              </div>
            </div>
          )}

          {activeTab === "presence" && (
            <div className="relative inline-flex">
              <Rex
                size={60}
                className="cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95"
                title="Rex Presence"
              />
              <span className="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-2 ring-background" />
            </div>
          )}
        </div>

        {/* Right: Real IDE Colored Code Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-muted/30 p-3 sm:p-4 lg:col-span-7">
          <div className="flex items-center justify-between pb-2.5">
            <span className="font-mono text-[11px] text-muted-foreground">
              {activeExample.filename}
            </span>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyCode}
              className="h-6 gap-1 px-2 text-[11px] text-muted-foreground hover:text-foreground"
              title="Copy code"
            >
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
                <code>{activeExample.code}</code>
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DotmatesUsageExamples;
