"use client";

import * as React from "react";
import { CopyButton } from "./copy-button";
import { cn } from "@/lib/utils";

export interface CodeSnippetProps {
  /** The plain text source code (used for fallback display and copy action) */
  readonly code: string;
  /** Pre-rendered syntax highlighted HTML (e.g. from Shiki) */
  readonly codeHtml?: string;
  /** Optional title or filename displayed in header */
  readonly title?: string;
  /** Optional custom controls on header left */
  readonly headerLeft?: React.ReactNode;
  /** Optional custom controls on header right (e.g. package manager switcher) */
  readonly headerRight?: React.ReactNode;
  /** Maximum scroll container height (defaults to max-h-[500px]) */
  readonly maxHeight?: string;
  /** Additional container classes */
  readonly className?: string;
  /** Optional command line prompt prefix, e.g. "$" */
  readonly prefix?: string;
  /** Whether to hide the floating or header copy button */
  readonly hideCopy?: boolean;
  /** Optional children for fallback rendering */
  readonly children?: React.ReactNode;
}

export function CodeSnippet({
  code,
  codeHtml,
  title,
  headerLeft,
  headerRight,
  maxHeight = "max-h-[500px]",
  className = "",
  prefix,
  hideCopy = false,
  children,
}: CodeSnippetProps) {
  const hasHeader = Boolean(title || headerLeft || headerRight);

  return (
    <div
      className={cn(
        "group preview-card relative overflow-hidden rounded-md border border-border bg-muted/20 shadow-sm text-card-foreground  transition-colors",
        className,
      )}>
      {/* Top Header Bar (if title, left controls, or right controls are provided) */}
      {hasHeader ? (
        <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-muted/40 px-3.5 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            {headerLeft}
            {title && (
              <span className="truncate font-mono text-[11.5px] font-medium text-foreground/85">
                {title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {headerRight}
            {!hideCopy && code && (
              <CopyButton
                value={code}
                variant="ghost"
                size="icon"
                className="size-7 rounded-md border border-border/70 bg-background/80 backdrop-blur-xs text-muted-foreground hover:bg-background hover:text-foreground shadow-2xs"
              />
            )}
          </div>
        </div>
      ) : (
        /* Floating Corner Copy Button (when no header is present) */
        !hideCopy &&
        code && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <CopyButton
              value={code}
              variant="ghost"
              size="icon"
              className="size-7 rounded-md border border-border/70 bg-background/80 backdrop-blur-xs text-muted-foreground hover:bg-background hover:text-foreground shadow-2xs"
            />
          </div>
        )
      )}

      {/* Code Scrollable Area */}
      <div className={cn("overflow-y-auto overflow-x-auto", maxHeight)}>
        {codeHtml ? (
          <div
            className={cn(
              "not-typeset p-4 text-xs font-mono leading-relaxed",
              !hasHeader && !hideCopy && code ? "pr-12" : "",
              "[&_.shiki]:m-0! [&_.shiki]:bg-transparent! [&_.shiki]:p-0! [&_.shiki]:border-none!",
              "[&_pre]:m-0! [&_pre]:bg-transparent! [&_pre]:p-0! [&_pre]:border-none! [&_pre]:rounded-none! [&_pre]:overflow-visible!",
              "[&_code]:font-mono! [&_code]:text-xs! [&_code]:bg-transparent! [&_code]:p-0! [&_code]:border-none!",
            )}
            dangerouslySetInnerHTML={{ __html: codeHtml }}
          />
        ) : children ? (
          <div
            className={cn(
              "not-typeset p-4 font-mono text-xs text-foreground leading-relaxed",
              !hasHeader && !hideCopy && code ? "pr-12" : "",
              "[&_pre]:m-0! [&_pre]:bg-transparent! [&_pre]:p-0! [&_pre]:border-none! [&_pre]:rounded-none!",
              "[&_code]:font-mono! [&_code]:text-xs! [&_code]:bg-transparent! [&_code]:p-0!",
            )}>
            {children}
          </div>
        ) : (
          <pre
            className={cn(
              "not-typeset m-0! overflow-x-auto border-none! bg-transparent! p-4 font-mono text-xs text-foreground leading-relaxed",
              !hasHeader && !hideCopy && code ? "pr-12" : "",
            )}>
            {prefix && (
              <span className="mr-2 select-none text-muted-foreground/60">{prefix}</span>
            )}
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}

export default CodeSnippet;
