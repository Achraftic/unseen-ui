"use client";

import * as React from "react";
import { Check, Copy, FileText, Code2 } from "lucide-react";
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
        "group relative overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-colors dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
        className,
      )}>
      {/* Code Block Header */}
      <div className="flex items-center justify-between border-border border-b bg-muted/50 px-4 py-2 text-muted-foreground text-xs dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:text-zinc-400">
        <div className="flex items-center gap-2 font-mono">
          <Code2 className="size-3.5 text-primary" />
          <span className="font-medium text-foreground dark:text-zinc-200">
            {filename || language}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {showCopyMarkdown && (
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-background/80 px-2 py-1 font-medium text-[11px] text-muted-foreground transition hover:border-primary/40 hover:bg-accent hover:text-foreground dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-primary/50 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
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
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-background/80 px-2 py-1 font-medium text-[11px] text-muted-foreground transition hover:border-primary/40 hover:bg-accent hover:text-foreground dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-primary/50 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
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
          </button>
        </div>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto bg-background/40 p-4 font-mono text-foreground text-xs leading-relaxed dark:bg-zinc-950 dark:text-zinc-100">
        <pre className="outline-none">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
