/**
 * @title "Job Card"
 * @description "Card that shows job position, remote working options, company name, and action button."
 */

import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { ClaudeAI } from "developer-icons";
import { ArrowUpRight, Bookmark, Briefcase, MapPin, Zap } from "lucide-react";
import { useState } from "react";

export default function CardJob() {
  const [save, setSave] = useState(false);
  return (
    <div className="relative z-0 max-w-md overflow-hidden rounded-2xl bg-card w-76 shadow-xs">
      <div className=" text-left p-6 flex flex-col gap-y-7 ">
        <div className="flex items-center  justify-between">
          <div className="rounded-full border border-border bg-muted p-2 w-max">
            <ClaudeAI size={28} strokeWidth={1.5} />
          </div>

          <Button size="sm"  onClick={() => setSave((prev) => !prev)} variant="secondary">
            Save
            <Bookmark className={cn("transition-all duration-200", save && "fill-current")} />
          </Button>
        </div>

        <div className="mb-12">
            <div className="mb-2 flex items-center gap-1.5    ">

          <p className="text-[13px]  font-semibold">Anthropic AI</p>
          <p className="text-[10px] text-muted-foreground/60">3 days ago</p>

            </div>
          <h2 className="font-medium text-xl text-foreground leading-tight sm:text-2xl">
            Software Engineer
          </h2>

          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <span> Remote</span>
              <span>Full-time</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="">
            <span className="font-semibold text-sm  text-foreground">$120k - $140k</span>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>New York, NY</span>
            </div>
          </div>
          <Button variant="default" >
            Apply now
          </Button>
        </div>
      </div>
      {/* Glow ambient lighting */}
      <div className="pointer-events-none absolute top-32 right-0 size-24 rounded-full bg-gradient-to-tl from-[#6366F1]/20 via-[#3171C6]/20 to-transparent blur-2xl" />
    </div>
  );
}
