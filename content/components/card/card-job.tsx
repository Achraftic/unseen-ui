/**
 * @title "Job Card"
 * @description "Card that shows job position, remote working options, company name, and action button."
 */

"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ClaudeAI } from "developer-icons";
import { Bookmark } from "lucide-react";
import { useState } from "react";

export default function CardJob() {
  const [save, setSave] = useState(false);
  return (
    <div className="relative z-0 w-76 max-w-md overflow-hidden rounded-2xl bg-card text-card-foreground shadow-xs">
      <div className="flex flex-col gap-y-7 p-6 text-left">
        <div className="flex items-center justify-between">
          <div className="w-max rounded-full border border-border bg-muted p-2">
            <ClaudeAI size={28} strokeWidth={1.5} />
          </div>

          <Button size="sm" onClick={() => setSave((prev) => !prev)} variant="secondary">
            Save
            <Bookmark className={cn("transition-all duration-200", save && "fill-current")} />
          </Button>
        </div>

        <div className="mb-12">
          <div className="mb-2 flex items-center gap-1.5">
            <p className="font-semibold text-[13px]">Anthropic AI</p>
            <p className="text-[10px] text-muted-foreground/60">3 days ago</p>
          </div>
          <h2 className="font-medium text-foreground text-xl leading-tight sm:text-2xl">
            Software Engineer
          </h2>

          <div className="mt-2 flex items-center gap-3 text-muted-foreground text-xs">
            <div className="flex items-center gap-1.5">
              <span> Remote</span>
              <span>Full-time</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="">
            <span className="font-semibold text-foreground text-sm">$120k - $140k</span>
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <span>New York, NY</span>
            </div>
          </div>
          <Button variant="default">Apply now</Button>
        </div>
      </div>
      {/* Glow ambient lighting */}
      <div className="pointer-events-none absolute top-32 right-0 size-24 rounded-full bg-gradient-to-tl from-[#6366F1]/20 via-[#3171C6]/20 to-transparent blur-2xl" />
    </div>
  );
}
