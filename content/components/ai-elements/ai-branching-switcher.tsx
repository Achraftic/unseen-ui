/**
 * @title "AI Branching Switcher"
 * @description "Alternative completion pagination bar allowing navigation between model regenerations and parallel completion branches."
 */
"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";

export const BRANCH_RESPONSES = [
  "**Option 1 (Context API)**: Implement state using React context with localized providers to minimize prop drilling across your feature components.",
  "**Option 2 (Micro-Store)**: A lighter approach uses `zustand` with granular selectors to eliminate redundant tree re-renders.",
  "**Option 3 (URL Sync)**: Synchronize search parameters via `nuqs` or Next.js `useSearchParams()` for bookmarkable, shareable UI states.",
];

export interface AiBranchingSwitcherProps {
  responses?: string[];
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
  onRegenerate?: () => void;
  renderContent?: boolean;
  className?: string;
}

export default function AiBranchingSwitcher({
  responses = BRANCH_RESPONSES,
  currentIndex,
  onIndexChange,
  onRegenerate,
  renderContent = true,
  className = "",
}: AiBranchingSwitcherProps) {
  const [internalIndex, setInternalIndex] = React.useState(0);
  const [copied, setCopied] = React.useState(false);

  const index = currentIndex ?? internalIndex;
  const setIndex = (newIndex: number) => {
    if (currentIndex === undefined) {
      setInternalIndex(newIndex);
    }
    onIndexChange?.(newIndex);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(responses[index] || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const footer = (
    <div className="flex items-center justify-between gap-2">
      {/* Branch controls */}
      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous response"
          className="size-9 [@media(hover:hover)_and_(pointer:fine)]:size-7"
          disabled={index === 0}
          onClick={() => setIndex(Math.max(0, index - 1))}>
          <ChevronLeft className="size-3.5" />
        </Button>
        <span className="text-muted-foreground px-1 text-xs font-medium tabular-nums">
          {index + 1} / {responses.length}
        </span>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next response"
          className="size-9 [@media(hover:hover)_and_(pointer:fine)]:size-7"
          disabled={index === responses.length - 1}
          onClick={() => setIndex(Math.min(responses.length - 1, index + 1))}>
          <ChevronRight className="size-3.5" />
        </Button>
      </div>

      {/* Quick utility actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy"}
          title={copied ? "Copied" : "Copy"}
          className="text-muted-foreground size-9 [@media(hover:hover)_and_(pointer:fine)]:size-7">
          {copied ? (
            <Check aria-hidden="true" className="text-foreground size-3.5" />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onRegenerate}
          aria-label="Regenerate"
          title="Regenerate"
          className="text-muted-foreground size-9 [@media(hover:hover)_and_(pointer:fine)]:size-7">
          <RotateCcw aria-hidden="true" className="size-3.5" />
        </Button>
      </div>
    </div>
  );

  if (!renderContent) {
    return <div className={className}>{footer}</div>;
  }

  return (
    <div className={`w-full max-w-xl p-2 sm:p-4 ${className}`}>
      <div className="space-y-4">
        {/* Dynamic response content */}
        <div className="bg-muted/30 text-foreground min-h-[64px] rounded-2xl p-4 text-sm leading-relaxed">
          <div className="[&>code]:bg-muted space-y-1.5 text-sm leading-relaxed [&>code]:rounded-sm [&>code]:px-1 [&>code]:py-0.5 [&>code]:font-mono [&>code]:text-xs [&>p]:mb-0 [&>strong]:font-medium">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{responses[index]}</ReactMarkdown>
          </div>
        </div>

        {/* Footer pagination and actions */}
        {footer}
      </div>
    </div>
  );
}
