"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { BlockData } from "@/lib/registry";
import { generateBlockPageAiPrompt } from "@/lib/block-usage";
import { cn } from "@/lib/utils";

export interface CopyPageAiButtonProps {
  readonly block: BlockData;
  readonly className?: string;
}

export function CopyPageAiButton({ block, className = "" }: CopyPageAiButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(async () => {
    try {
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const content = generateBlockPageAiPrompt(block, origin);
      await navigator.clipboard.writeText(content);
      setCopied(true);
  
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy block page for AI agent:", err);
      toast.error("Failed to copy page");
    }
  }, [block]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className={cn(
        "gap-1.5 bg-card px-2.5 font-medium text-muted-foreground text-xs shadow-sm hover:bg-card/90 hover:text-foreground",
        className,
      )}
      title="Copy page markdown for AI agents (Cursor, Claude, Copilot, ChatGPT)">
      {copied ? (
        <>
          <Check className="size-3.5 text-foreground" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 " aria-hidden="true" />
          <span className="hidden sm:inline">Copy Page </span>
          <span className="sm:hidden">Copy for AI</span>
        </>
      )}
    </Button>
  );
}

export default CopyPageAiButton;
