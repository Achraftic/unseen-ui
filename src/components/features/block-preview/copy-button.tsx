"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CopyButtonProps {
  readonly value: string;
  readonly className?: string;
  readonly label?: string;
  readonly variant?: "toolbar" | "outline" | "default" | "ghost";
  readonly size?: "sm" | "icon" | "icon-sm" | "icon-xs";
}

export function CopyButton({
  value,
  className = "",
  label,
  variant = "toolbar",
  size = "icon-xs",
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
      toast.error("Failed to copy");
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onCopy}
      className={cn(className)}
      title="Copy to clipboard"
      aria-label={label ? undefined : copied ? "Copied to clipboard" : "Copy to clipboard"}>
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      {label && <span>{copied ? "Copied" : label}</span>}
    </Button>
  );
}

// Re-export BlockCopyActions for backward compatibility
export { BlockCopyActions, type BlockCopyActionsProps } from "./block-copy-actions";
