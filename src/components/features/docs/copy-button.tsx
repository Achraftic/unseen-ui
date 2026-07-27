"use client";

import * as React from "react";
import { Check, Copy, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  value: string;
  asMarkdown?: boolean;
  language?: string;
}

export function CopyButton({
  value,
  asMarkdown = false,
  language = "tsx",
  className,
  children,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const textToCopy = asMarkdown ? `\`\`\`${language}\n${value}\n\`\`\`` : value;

      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    },
    [value, asMarkdown, language],
  );

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 font-medium text-muted-foreground text-xs transition-colors hover:bg-accent hover:text-foreground",
        className,
      )}
      {...props}>
      {copied ? (
        <Check className="size-3.5 text-emerald-500" />
      ) : asMarkdown ? (
        <FileText className="size-3.5 text-primary" />
      ) : (
        <Copy className="size-3.5" />
      )}
      {children || <span>{copied ? "Copied" : asMarkdown ? "Copy MD" : "Copy"}</span>}
    </button>
  );
}
