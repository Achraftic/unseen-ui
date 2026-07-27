"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface InstallCommandBlockProps {
  name: string;
  className?: string;
}

export function InstallCommandBlock({ name, className }: InstallCommandBlockProps) {
  const [copied, setCopied] = useState(false);
  const command = `npx shadow-ui add ${name}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy command", err);
    }
  };

  return (
    <div
      className={cn(
        "group relative flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-xs transition-colors",
        className,
      )}>
      <div className="scrollbar-none flex items-center gap-3 overflow-x-auto">
        {/* <Terminal className="size-4 shrink-0 text-muted-foreground" /> */}
        <span className="shrink-0 select-none text-muted-foreground">$</span>
        <code className="whitespace-nowrap font-medium text-foreground">{command}</code>
      </div>

      <button
        type="button"
        onClick={copyToClipboard}
        aria-label="Copy install command"
        className="ml-3 inline-flex size-7 shrink-0 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  );
}
