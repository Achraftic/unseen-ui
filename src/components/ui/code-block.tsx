"use client";

import * as React from "react";
import { Check, Copy, FileText, Code2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
  showCopyMarkdown?: boolean;
  showCopyPrompt?: boolean;
}

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  className,
  showCopyMarkdown = true,
  showCopyPrompt = true,
}: CodeBlockProps) {
  const [copiedCode, setCopiedCode] = React.useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = React.useState(false);
  const [copiedPrompt, setCopiedPrompt] = React.useState(false);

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

  const handleCopyPrompt = React.useCallback(async () => {
    const title = filename || "Component";
    const promptContent = `Here is the ${language.toUpperCase()} component code for \`${title}\`:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nPlease adapt, customize, or integrate this component into my project following modern React and Tailwind CSS best practices.`;
    await navigator.clipboard.writeText(promptContent);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  }, [code, language, filename]);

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
          {showCopyPrompt && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyPrompt}
              className="h-7 gap-1 px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground"
              title="Copy as AI prompt">
              {copiedPrompt ? (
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
          )}

          {showCopyMarkdown && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyMarkdown}
              className="h-7 gap-1 px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground"
              title="Copy as Markdown codeblock">
              {copiedMarkdown ? (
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
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyCode}
            className="h-7 gap-1 px-2 text-[11px] font-medium text-muted-foreground hover:text-foreground"
            title="Copy raw code">
            {copiedCode ? (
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
