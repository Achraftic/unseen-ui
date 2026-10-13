"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { DOTMATES_METADATA } from "@/components/dotmates";
import { Button } from "@/components/ui/button";
import { DotmateRosterCard } from "./roster-card";

export interface DotmatesRosterSectionProps {
  /**
   * @deprecated Pass directly to DotmatesUsageExamples. Kept for backwards compatibility.
   */
  highlightedCodeMap?: Record<string, string>;
}

export function DotmatesRosterSection(_props: DotmatesRosterSectionProps = {}) {
  const [isAllAnimated, setIsAllAnimated] = React.useState<boolean>(true);

  return (
    <div className="space-y-10">
      {/* Roster Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-medium text-2xl text-foreground tracking-tight">
            Individual Avatar Blocks
          </h2>
          <p className="text-muted-foreground text-sm">
            Each avatar is also packaged as an independent block ready to install on demand.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Button
            variant={isAllAnimated ? "secondary" : "outline"}
            size="sm"
            onClick={() => setIsAllAnimated((v) => !v)}
            className="gap-1.5 text-xs shadow-none">
            {isAllAnimated ? (
              <>
                <Pause className="size-3.5 text-foreground" />
                <span>Animate All ({DOTMATES_METADATA.length})</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 text-muted-foreground" />
                <span>Play Animation</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Avatars Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {DOTMATES_METADATA.map((meta, index) => (
          <DotmateRosterCard
            key={meta.id}
            meta={meta}
            index={index}
            isAnimated={isAllAnimated}
          />
        ))}
      </div>
    </div>
  );
}
