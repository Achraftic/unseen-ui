/**
 * @title "Job Card"
 * @description "Card that shows job position, remote working options, company name, and action button."
 * @new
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
    <div className="bg-card text-card-foreground w-76 max-w-md overflow-hidden rounded-2xl shadow-xs">
      <div className="flex flex-col gap-y-7 p-6 text-left">
        <div className="flex items-center justify-between">
          <div className="border-border bg-muted w-max rounded-full border p-2">
            <ClaudeAI size={28} strokeWidth={1.5} />
          </div>

          <Button size="sm" onClick={() => setSave((prev) => !prev)} variant="secondary">
            Save
            <Bookmark className={cn("transition-all duration-200", save && "fill-current")} />
          </Button>
        </div>

        <div className="mb-12">
          <div className="mb-2 flex items-center gap-1.5">
            <p className="text-[13px] font-semibold">Anthropic AI</p>
            <p className="text-muted-foreground/60 text-[10px]">3 days ago</p>
          </div>
          <h2 className="text-foreground text-xl leading-tight font-medium sm:text-2xl">
            Software Engineer
          </h2>

          <div className="text-muted-foreground mt-2 flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span> Remote</span>
              <span>Full-time</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="">
            <span className="text-foreground text-sm font-semibold">$120k - $140k</span>
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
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
