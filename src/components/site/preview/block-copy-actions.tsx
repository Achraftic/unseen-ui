"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CLI_PACKAGE_PREFIX } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ChatGptIcon, ClaudeIcon, CursorIcon, V0Icon } from "./ai-chat-icons";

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

  const handleOpenIn = React.useCallback(
    async (platform: "chatgpt" | "claude" | "cursor" | "v0") => {
      const promptContent = `Use this React / Next.js component in my application.

Component: ${block.title} (${CLI_PACKAGE_PREFIX}/${block.name})

\`\`\`tsx
${block.code}
\`\`\`

Instructions:
1. Adapt this component to fit my existing design and theme.
2. Ensure all imports, props, and dependencies are properly configured.
3. Keep the code clean, modular, and fully accessible.`;

      // 1. Copy full prompt to clipboard
      try {
        await navigator.clipboard.writeText(promptContent);
      } catch (err) {
        console.error("Failed to copy prompt to clipboard:", err);
      }

      // 2. Prepare query string (staying within safe URL query limits)
      const conciseQuery = `Help me implement this ${block.title} component (${CLI_PACKAGE_PREFIX}/${block.name}) in my React/Next.js application. I have copied the full component code to my clipboard.`;
      const query = promptContent.length > 1800 ? conciseQuery : promptContent;

      let targetUrl = "";
      let platformName = "";

      switch (platform) {
        case "chatgpt":
          platformName = "ChatGPT";
          targetUrl = `https://chatgpt.com/?q=${encodeURIComponent(query)}`;
          break;
        case "claude":
          platformName = "Claude";
          targetUrl = `https://claude.ai/new?q=${encodeURIComponent(query)}`;
          break;
        case "cursor":
          platformName = "Cursor";
          targetUrl = `cursor://composer?text=${encodeURIComponent(conciseQuery)}`;
          break;
        case "v0":
          platformName = "v0";
          targetUrl = `https://v0.dev/chat?q=${encodeURIComponent(query)}`;
          break;
      }

      // 3. Launch target platform with feedback
      if (platform === "cursor") {
        window.location.href = targetUrl;
        toast.success("Opening in Cursor", {
          description: "Prompt copied to clipboard. Press Ctrl+V (or ⌘V) to paste.",
        });
      } else {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
        toast.success(`Opening in ${platformName}`, {
          description: "Prompt copied to clipboard.",
        });
      }
    },
    [block.name, block.title, block.code],
  );

  return (
    <div className={cn("inline-flex items-center -space-x-px", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant={variant}
            size={size}
            onClick={handleCopyCode}
            className="h-8 gap-1.5 px-2.5 font-medium text-muted-foreground text-xs hover:text-foreground"
            title="Copy raw code">
            {copiedType === "code" ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <Copy className="size-3.5" />
            )}
            <span>{copiedType === "code" ? "Copied" : "Code"}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[185px]">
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

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2 py-1 font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
              Open in
            </DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => handleOpenIn("chatgpt")}
              className="group flex cursor-pointer items-center gap-2 text-xs">
              <ChatGptIcon className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground group-data-[highlighted]:text-foreground" />
              <span>ChatGPT</span>
              <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground group-data-[highlighted]:translate-x-0.5 group-data-[highlighted]:-translate-y-0.5 group-data-[highlighted]:text-foreground" />
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleOpenIn("claude")}
              className="group flex cursor-pointer items-center gap-2 text-xs">
              <ClaudeIcon className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground group-data-[highlighted]:text-foreground" />
              <span>Claude</span>
              <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground group-data-[highlighted]:translate-x-0.5 group-data-[highlighted]:-translate-y-0.5 group-data-[highlighted]:text-foreground" />
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleOpenIn("cursor")}
              className="group flex cursor-pointer items-center gap-2 text-xs">
              <CursorIcon className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground group-data-[highlighted]:text-foreground" />
              <span>Cursor</span>
              <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground group-data-[highlighted]:translate-x-0.5 group-data-[highlighted]:-translate-y-0.5 group-data-[highlighted]:text-foreground" />
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleOpenIn("v0")}
              className="group flex cursor-pointer items-center gap-2 text-xs">
              <V0Icon className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground group-data-[highlighted]:text-foreground" />
              <span>v0</span>
              <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground group-data-[highlighted]:translate-x-0.5 group-data-[highlighted]:-translate-y-0.5 group-data-[highlighted]:text-foreground" />
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
