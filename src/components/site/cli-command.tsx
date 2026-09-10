"use client";

import * as React from "react";
import { Check, Copy, SquareTerminal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export interface CliCommandProps {
  readonly name: string;
  readonly command?: string;
  readonly variant?: "button" | "box";
  readonly className?: string;
}


export function CliCommand({ name, command, variant = "button", className = "" }: CliCommandProps) {
  const [copied, setCopied] = React.useState(false);

  const fullCommand = command || `npx shadcn@latest add @shadow-ui/${name}`;

  const onCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(fullCommand);
      setCopied(true);
      toast.success("Copied CLI command to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy CLI command:", err);
    }
  };

  if (variant === "button") {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onCopy}
        className={`h-8 gap-1.5 px-2.5 font-medium text-foreground text-xs hover:border-foreground/30 ${className}`}
        title={`Copy: ${fullCommand}`}>
        {copied ? (
          <>
            <Check className="size-3.5 text-success" />
            <span className="font-medium text-success">Copied</span>
          </>
        ) : (
          <>
            <SquareTerminal className="size-3.5 text-muted-foreground" />
            <span>CLI</span>
          </>
        )}
      </Button>
    );
  }

  return (
    <div
      className={`flex w-full max-w-md items-center justify-between rounded-xl border border-border bg-muted/60 px-3.5 py-2 transition-colors ${className}`}>
      <div className="flex items-center gap-2 overflow-hidden font-mono text-foreground text-xs">
        <SquareTerminal className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="truncate">{fullCommand}</span>
      </div>

      <Button
        variant="outline"
        size="icon"
        onClick={onCopy}
        className="ml-2 size-7 shrink-0 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
        title="Copy CLI command">
        {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
      </Button>
    </div>
  );
}
