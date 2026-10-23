/**
 * @title "AI Branching Switcher"
 * @description "Alternative completion pagination bar allowing navigation between model regenerations and parallel completion branches."
 */
"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const RESPONSES = [
  "Option 1: You can implement this using React context to minimize prop drilling across your feature components.",
  "Option 2: A lighter approach is using zustand with localized selectors to prevent excessive re-renders.",
  "Option 3: If you need URL synchronization, use search parameters via nuqs or native Next.js useRouter.",
];

export default function AiBranchingSwitcher() {
  const [index, setIndex] = React.useState(0);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(RESPONSES[index]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-4">
        {/* Dynamic response content */}
        <div className="min-h-[64px] rounded-2xl bg-muted/30 p-4 text-foreground text-sm leading-relaxed">
          {RESPONSES[index]}
        </div>

        {/* Footer pagination and actions */}
        <div className="flex items-center justify-between pt-1">
          {/* Branch controls */}
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="size-7"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}>
              <ChevronLeft className="size-3.5" />
            </Button>
            <span className="px-1 font-medium text-muted-foreground text-xs">
              {index + 1} / {RESPONSES.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="size-7"
              disabled={index === RESPONSES.length - 1}
              onClick={() => setIndex((i) => Math.min(RESPONSES.length - 1, i + 1))}>
              <ChevronRight className="size-3.5" />
            </Button>
          </div>

          {/* Quick utility actions */}
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-7 px-2 text-muted-foreground text-xs">
              {copied ? (
                <Check className="mr-1 size-3 text-foreground" />
              ) : (
                <Copy className="mr-1 size-3" />
              )}
              {copied ? "Copied" : "Copy"}
            </Button>
            <Button variant="ghost" size="sm" className="h-7 px-2 text-muted-foreground text-xs">
              <RotateCcw className="mr-1 size-3" />
              Regenerate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
