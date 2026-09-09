"use client";

import * as React from "react";
import { Check, Copy, FileText, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
  showCopyMarkdown?: boolean;
}

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  className,
  showCopyMarkdown = true,
}: CodeBlockProps) {
  const [copiedCode, setCopiedCode] = React.useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = React.useState(false);

  const handleCopyCode = React.useCallback(async () => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  }, [code]);

  const handleCopyMarkdown = React.useCallback(async () => {
    const markdownContent = `\`\`\`${language}\n${code}\n\`\`\``;
    await navigator.clipboard.writeText(markdownContent);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2000);
  }, [code, language]);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-colors",
        className,
      )}>
      {/* Code Block Header */}
      <div className="flex items-center justify-between border-border border-b bg-muted/50 px-4 py-2 text-muted-foreground text-xs">
        <div className="flex items-center gap-2 font-mono">
          <Code2 className="size-3.5 text-primary" />
          <span className="font-medium text-foreground">
            {filename || language}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {showCopyMarkdown && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyMarkdown}
              className="h-7 gap-1 px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground"
              title="Copy as Markdown codeblock">
              {copiedMarkdown ? (
                <>
                  <Check className="size-3 text-emerald-500" />
                  <span className="font-medium text-emerald-500">MD Copied</span>
                </>
              ) : (
                <>
                  <FileText className="size-3 text-primary" />
                  <span>Copy MD</span>
                </>
              )}
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyCode}
            className="h-7 gap-1 px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground"
            title="Copy raw code">
            {copiedCode ? (
              <>
                <Check className="size-3 text-emerald-500" />
                <span className="font-medium text-emerald-500">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3" />
                <span>Copy Code</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto bg-muted/30 p-4 font-mono text-foreground text-xs leading-relaxed">
        <pre className="outline-none">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
