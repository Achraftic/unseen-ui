/**
 * @title "AI Diff Stream View"
 * @description "Generative diff preview component displaying line additions, deletions, and one-click accept or discard controls."
 */
"use client";

import * as React from "react";
import { Check, Trash2, FileCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface AiDiffStreamViewProps {
  filename?: string;
  additions?: number;
  deletions?: number;
  onAccept?: () => void;
  onDiscard?: () => void;
  className?: string;
}

export default function AiDiffStreamView({
  filename = "lib/utils.ts",
  additions = 3,
  deletions = 2,
  onAccept,
  onDiscard,
  className = "",
}: AiDiffStreamViewProps) {
  const [resolved, setResolved] = React.useState<"accepted" | "discarded" | null>(null);

  const handleAccept = () => {
    setResolved("accepted");
    onAccept?.();
  };

  const handleDiscard = () => {
    setResolved("discarded");
    onDiscard?.();
  };

  return (
    <div className={`w-full max-w-xl p-2 sm:p-4 ${className}`}>
      <div className="space-y-4">
        {/* Top File bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <FileCode className="text-foreground size-4 shrink-0" />
            <span
              title={filename}
              className="text-foreground min-w-0 truncate font-mono text-xs font-medium">
              {filename}
            </span>
            <Badge variant="secondary" className="shrink-0 text-[11px] tabular-nums">
              +{additions} / -{deletions}
            </Badge>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {resolved ? (
              <span className="text-muted-foreground text-xs capitalize">{resolved}</span>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDiscard}
                  className="text-muted-foreground hover:text-foreground h-9 px-2.5 text-xs [@media(hover:hover)_and_(pointer:fine)]:h-7">
                  <Trash2 className="mr-1 size-3 shrink-0" />
                  Discard
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleAccept}
                  className="h-9 px-2.5 text-xs [@media(hover:hover)_and_(pointer:fine)]:h-7">
                  <Check className="mr-1 size-3 shrink-0" />
                  Accept
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Diff Content Box */}
        <div className="bg-muted/40 overflow-x-auto rounded-2xl p-4 font-mono text-xs leading-relaxed">
          <div className="min-w-max">
            <div className="text-muted-foreground opacity-50 select-none">
              1 import &#123; clsx, type ClassValue &#125; from &quot;clsx&quot;;
            </div>
            <div className="text-muted-foreground opacity-50 select-none">
              2 import &#123; twMerge &#125; from &quot;tailwind-merge&quot;;
            </div>
            <div className="text-muted-foreground opacity-50 select-none">3 </div>
            <div className="bg-destructive/10 text-destructive -mx-2 rounded px-2 py-0.5">
              - export function cn(...inputs: any[]) &#123;
            </div>
            <div className="bg-destructive/10 text-destructive -mx-2 rounded px-2 py-0.5">
              - return twMerge(inputs);
            </div>
            <div className="bg-foreground/10 text-foreground -mx-2 rounded px-2 py-0.5 font-medium">
              + export function cn(...inputs: ClassValue[]) &#123;
            </div>
            <div className="bg-foreground/10 text-foreground -mx-2 rounded px-2 py-0.5 font-medium">
              + return twMerge(clsx(inputs));
            </div>
            <div className="text-muted-foreground opacity-50 select-none">6 &#125;</div>
          </div>
        </div>
      </div>
    </div>
  );
}
