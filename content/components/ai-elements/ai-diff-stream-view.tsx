/**
 * @title "AI Diff Stream View"
 * @description "Generative diff preview component displaying line additions, deletions, and one-click accept or discard controls."
 */
"use client";

import * as React from "react";
import { GitCompare, Check, Trash2, FileCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AiDiffStreamView() {
  const [resolved, setResolved] = React.useState<"accepted" | "discarded" | null>(null);

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-4">
        {/* Top File bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode className="size-4 text-foreground" />
            <span className="text-xs font-mono font-medium text-foreground">lib/utils.ts</span>
            <Badge variant="secondary" className="text-[10px]">
              +3 / -2
            </Badge>
          </div>
          <div className="flex items-center gap-1.5">
            {resolved ? (
              <span className="text-xs text-muted-foreground capitalize">{resolved}</span>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setResolved("discarded")}
                  className="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="size-3 mr-1" />
                  Discard
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => setResolved("accepted")}
                  className="h-7 px-2.5 text-xs"
                >
                  <Check className="size-3 mr-1" />
                  Accept
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Diff Content Box */}
        <div className="overflow-x-auto rounded-2xl bg-muted/40 p-4 font-mono text-xs leading-relaxed">
          <div className="text-muted-foreground select-none opacity-50">1  import &#123; clsx, type ClassValue &#125; from &quot;clsx&quot;;</div>
          <div className="text-muted-foreground select-none opacity-50">2  import &#123; twMerge &#125; from &quot;tailwind-merge&quot;;</div>
          <div className="text-muted-foreground select-none opacity-50">3  </div>
          <div className="bg-destructive/10 text-destructive px-2 -mx-2 py-0.5 rounded">
            - export function cn(...inputs: any[]) &#123;
          </div>
          <div className="bg-destructive/10 text-destructive px-2 -mx-2 py-0.5 rounded">
            -   return twMerge(inputs);
          </div>
          <div className="bg-foreground/10 text-foreground font-medium px-2 -mx-2 py-0.5 rounded">
            + export function cn(...inputs: ClassValue[]) &#123;
          </div>
          <div className="bg-foreground/10 text-foreground font-medium px-2 -mx-2 py-0.5 rounded">
            +   return twMerge(clsx(inputs));
          </div>
          <div className="text-muted-foreground select-none opacity-50">6  &#125;</div>
        </div>
      </div>
    </div>
  );
}
