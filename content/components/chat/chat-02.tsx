/**
 * @title "Gradient Prompt Bar"
 * @description "Curved glowing AI input bar with mode buttons (Deep Search, Reasoning) and send action."
 */
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ArchiveIcon, Plus, SendHorizonal } from "lucide-react";

export default function Chat02() {
  const [value, setValue] = React.useState("");

  return (
    <div className="w-full max-w-2xl rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/30 via-emerald-500/20 to-primary/30 p-0.5">
      <div className="w-full rounded-[calc(1.5rem-2px)] bg-card p-4 backdrop-blur-xl">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={3}
          className="w-full resize-none border-0 bg-transparent p-2 text-foreground placeholder:text-muted-foreground focus:outline-none"
          placeholder="Ask AI anything or type a prompt..."
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border/40 pt-2">
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="size-8 rounded-lg"
              title="Add attachment"
            >
              <Plus className="size-4" strokeWidth={1.5} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-lg text-xs"
            >
              Deep Search
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1 rounded-lg text-xs"
            >
              <ArchiveIcon className="size-3.5" strokeWidth={1.5} />
              <span>Reason</span>
            </Button>
          </div>

          <Button size="icon" className="size-8 rounded-lg">
            <SendHorizonal className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
