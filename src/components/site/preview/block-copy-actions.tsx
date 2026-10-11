"use client";

import * as React from "react";
import { Check, ChevronDown, Copy, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CLI_PACKAGE_PREFIX } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface BlockCopyActionsProps {
  readonly block: {
    readonly name: string;
    readonly title: string;
    readonly code: string;
    readonly category?: string;
  };
  readonly variant?: "outline" | "ghost" | "default";
  readonly size?: "sm" | "icon";
  readonly className?: string;
}

export function BlockCopyActions({
  block,
  variant = "outline",
  size = "sm",
  className = "",
}: BlockCopyActionsProps) {
  const [copiedType, setCopiedType] = React.useState<"code" | "md" | "prompt" | null>(null);

  const handleCopyCode = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopiedType("code");
      toast.success("Component code copied");
      setTimeout(() => setCopiedType(null), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
      toast.error("Failed to copy code");
    }
  }, [block.code]);

  const handleCopyMarkdown = React.useCallback(async () => {
    try {
      const mdContent = `\`\`\`tsx\n${block.code}\n\`\`\``;
      await navigator.clipboard.writeText(mdContent);
      setCopiedType("md");
      toast.success("Markdown snippet copied");
      setTimeout(() => setCopiedType(null), 2000);
    } catch (err) {
      console.error("Failed to copy markdown:", err);
      toast.error("Failed to copy markdown");
    }
  }, [block.code]);

  const handleCopyPrompt = React.useCallback(async () => {
    try {
      const promptContent = `Use this React / Next.js component in my application.

Component: ${block.title} (${CLI_PACKAGE_PREFIX}/${block.name})

\`\`\`tsx
${block.code}
\`\`\`

Instructions:
1. Adapt this component to fit my existing design and theme.
2. Ensure all imports, props, and dependencies are properly configured.
3. Keep the code clean, modular, and fully accessible.`;

      await navigator.clipboard.writeText(promptContent);
      setCopiedType("prompt");
      toast.success("AI Prompt copied to clipboard");
      setTimeout(() => setCopiedType(null), 2000);
    } catch (err) {
      console.error("Failed to copy prompt:", err);
      toast.error("Failed to copy prompt");
    }
  }, [block.name, block.title, block.code]);

  return (
    <div className={cn("inline-flex items-center -space-x-px", className)}>
      {/* Primary Action Button: Copy Code */}
      <Button
        variant={variant}
        size={size}
        onClick={handleCopyCode}
        className="h-8 gap-1.5 rounded-r-none px-2.5 font-medium text-muted-foreground text-xs hover:text-foreground"
        title="Copy raw code">
        {copiedType === "code" ? (
          <Check className="size-3.5 text-success" />
        ) : (
          <Copy className="size-3.5" />
        )}
        <span>{copiedType === "code" ? "Copied" : "Code"}</span>
      </Button>

      {/* Dropdown Menu for additional copy options */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant={variant}
            size={size}
            className="h-8 w-7 rounded-l-none border-l-0 px-0 text-muted-foreground hover:text-foreground focus:ring-1"
            title="More copy options">
            <ChevronDown className="size-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[160px]">
          <DropdownMenuGroup>
            <DropdownMenuItem
              onClick={handleCopyCode}
              className="flex cursor-pointer items-center gap-2 text-xs">
              {copiedType === "code" ? (
                <Check className="size-3.5 text-success" />
              ) : (
                <Copy className="size-3.5 text-muted-foreground" />
              )}
              <span>Copy Code</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleCopyMarkdown}
              className="flex cursor-pointer items-center gap-2 text-xs">
              {copiedType === "md" ? (
                <Check className="size-3.5 text-success" />
              ) : (
                <FileText className="size-3.5 text-muted-foreground" />
              )}
              <span>Copy as Markdown</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleCopyPrompt}
              className="flex cursor-pointer items-center gap-2 text-xs">
              {copiedType === "prompt" ? (
                <Check className="size-3.5 text-success" />
              ) : (
                <Sparkles className="size-3.5 text-muted-foreground" />
              )}
              <span>Copy as AI Prompt</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
