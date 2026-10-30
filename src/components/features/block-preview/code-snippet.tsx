"use client";

import type * as React from "react";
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
        "group preview-card bg-muted/60 text-card-foreground relative overflow-hidden rounded-md transition-colors",
        className,
      )}>
      {/* Top Header Bar (if title, left controls, or right controls are provided) */}
      {hasHeader ? (
        <div className="bg-card flex items-center justify-between gap-3 px-3.5 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            {headerLeft}
            {title && (
              <span className="text-foreground/85 truncate font-mono text-[11.5px] font-medium">
                {title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {headerRight}
            {!hideCopy && code && (
              <CopyButton value={code} variant="ghost" size="icon" className="size-7" />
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
              className="border-border/70 bg-background/80 text-muted-foreground hover:bg-background hover:text-foreground size-7 rounded-md border shadow-2xs backdrop-blur-xs"
            />
          </div>
        )
      )}

      {/* Code Scrollable Area */}
      <div className={cn("overflow-x-auto overflow-y-auto", maxHeight)}>
        {codeHtml ? (
          <div
            className={cn(
              "not-typeset p-4 font-mono text-xs leading-relaxed",
              !hasHeader && !hideCopy && code ? "pr-12" : "",
              "[&_.shiki]:m-0! [&_.shiki]:border-none! [&_.shiki]:bg-transparent! [&_.shiki]:p-0!",
              "[&_pre]:m-0! [&_pre]:overflow-visible! [&_pre]:rounded-none! [&_pre]:border-none! [&_pre]:bg-transparent! [&_pre]:p-0!",
              "[&_code]:border-none! [&_code]:bg-transparent! [&_code]:p-0! [&_code]:font-mono! [&_code]:text-xs!",
            )}
            dangerouslySetInnerHTML={{ __html: codeHtml }}
          />
        ) : children ? (
          <div
            className={cn(
              "not-typeset text-foreground p-4 font-mono text-xs leading-relaxed",
              !hasHeader && !hideCopy && code ? "pr-12" : "",
              "[&_pre]:m-0! [&_pre]:rounded-none! [&_pre]:border-none! [&_pre]:bg-transparent! [&_pre]:p-0!",
              "[&_code]:bg-transparent! [&_code]:p-0! [&_code]:font-mono! [&_code]:text-xs!",
            )}>
            {children}
          </div>
        ) : (
          <pre
            className={cn(
              "not-typeset text-foreground m-0! overflow-x-auto border-none! bg-transparent! p-4 font-mono text-xs leading-relaxed",
              !hasHeader && !hideCopy && code ? "pr-12" : "",
            )}>
            {prefix && <span className="text-muted-foreground/60 mr-2 select-none">{prefix}</span>}
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}

export default CodeSnippet;
