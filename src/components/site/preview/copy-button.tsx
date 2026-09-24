"use client";

import * as React from "react";
import { Check, Copy, ChevronDown, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export interface CopyButtonProps {
  readonly value: string;
  readonly className?: string;
  readonly label?: string;
  readonly variant?: "outline" | "default" | "ghost";
  readonly size?: "sm" | "icon";
}

export function CopyButton({
  value,
  className = "",
  label,
  variant = "outline",
  size = "icon",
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
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onCopy}
      className={cn("h-8 gap-1.5 text-muted-foreground text-xs hover:text-foreground", className)}
      title="Copy to clipboard">
      {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
      {label && <span>{copied ? "Copied" : label}</span>}
    </Button>
  );
}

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
  readonly showAllButtons?: boolean;
}

export function BlockCopyActions({
  block,
  variant = "outline",
  size = "sm",
  className = "",
  showAllButtons = false,
}: BlockCopyActionsProps) {
  const [copiedType, setCopiedType] = React.useState<"code" | "md" | "prompt" | null>(null);
  const [popoverOpen, setPopoverOpen] = React.useState(false);

  const handleCopyCode = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopiedType("code");
      toast.success("Component code copied");
      setTimeout(() => setCopiedType(null), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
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
    }
  }, [block.code]);

  const handleCopyPrompt = React.useCallback(async () => {
    try {
      const promptContent = `Use this React / Next.js component in my application.

Component: ${block.title} (${siteConfig.cli.packagePrefix}/${block.name})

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
    }
  }, [block.name, block.title, block.code]);

  if (showAllButtons) {
    return (
      <div className={cn("flex items-center gap-1.5", className)}>
        <Button
          variant={variant}
          size={size}
          onClick={handleCopyPrompt}
          className="h-7 gap-1 px-2 font-medium text-[11px] text-muted-foreground hover:text-foreground"
          title="Copy as AI prompt">
          {copiedType === "prompt" ? (
            <>
              <Check className="size-3 text-success" />
              <span className="font-medium text-success">Prompt Copied</span>
            </>
          ) : (
            <>
              <Sparkles className="size-3 text-primary" />
              <span>Copy to Prompt</span>
            </>
          )}
        </Button>

        <Button
          variant={variant}
          size={size}
          onClick={handleCopyMarkdown}
          className="h-7 gap-1 px-2 font-medium text-[11px] text-muted-foreground hover:text-foreground"
          title="Copy as Markdown codeblock">
          {copiedType === "md" ? (
            <>
              <Check className="size-3 text-success" />
              <span className="font-medium text-success">MD Copied</span>
            </>
          ) : (
            <>
              <FileText className="size-3 text-primary" />
              <span>Copy as MD</span>
            </>
          )}
        </Button>

        <Button
          variant={variant}
          size={size}
          onClick={handleCopyCode}
          className="h-7 gap-1 px-2 font-medium text-[11px] text-muted-foreground hover:text-foreground"
          title="Copy raw code">
          {copiedType === "code" ? (
            <>
              <Check className="size-3 text-success" />
              <span className="font-medium text-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>Copy Code</span>
            </>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center -space-x-px", className)}>
      <Button
        variant={variant}
        size={size}
        onClick={handleCopyCode}
        className="h-8 gap-1.5 rounded-r-none px-2.5 text-muted-foreground text-xs hover:text-foreground"
        title="Copy raw code">
        {copiedType === "code" ? (
          <Check className="size-3.5 text-success" />
        ) : (
          <Copy className="size-3.5" />
        )}
        <span>{copiedType === "code" ? "Copied" : "Code"}</span>
      </Button>

      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={variant}
            size={size}
            className="h-8 w-7 rounded-l-none border-l-0 px-0 text-muted-foreground hover:text-foreground"
            title="More copy options">
            <ChevronDown className="size-3" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-44 space-y-0.5 p-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              handleCopyCode();
              setPopoverOpen(false);
            }}
            className="h-7.5 w-full justify-start gap-2 px-2 font-normal text-foreground text-xs hover:bg-muted">
            {copiedType === "code" ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <Copy className="size-3.5 text-muted-foreground" />
            )}
            <span>Copy Code</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              handleCopyMarkdown();
              setPopoverOpen(false);
            }}
            className="h-7.5 w-full justify-start gap-2 px-2 font-normal text-foreground text-xs hover:bg-muted">
            {copiedType === "md" ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <FileText className="size-3.5 text-muted-foreground" />
            )}
            <span>Copy as MD</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              handleCopyPrompt();
              setPopoverOpen(false);
            }}
            className="h-7.5 w-full justify-start gap-2 px-2 font-normal text-foreground text-xs hover:bg-muted">
            {copiedType === "prompt" ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <Sparkles className="size-3.5 text-primary" />
            )}
            <span>Copy to Prompt</span>
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
