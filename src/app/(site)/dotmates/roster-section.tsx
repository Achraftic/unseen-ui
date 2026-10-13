"use client";

import * as React from "react";
import { DOTMATES_METADATA } from "@/components/dotmates";
import { DotmateRosterCard } from "./roster-card";

export interface DotmatesRosterSectionProps {
  /**
   * @deprecated Pass directly to DotmatesUsageExamples. Kept for backwards compatibility.
   */
  highlightedCodeMap?: Record<string, string>;
}

export function DotmatesRosterSection(_props: DotmatesRosterSectionProps = {}) {
  return (
    <div className="space-y-10">
      {/* Roster Header */}
      <div className="space-y-1">
        <h2 className="font-medium text-2xl text-foreground tracking-tight">
          Individual Avatar Blocks
        </h2>
        <p className="text-muted-foreground text-sm">
          Each avatar is also packaged as an independent block ready to install on demand.
        </p>
      </div>

      {/* Avatars Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {DOTMATES_METADATA.map((meta) => (
          <DotmateRosterCard key={meta.id} meta={meta} />
        ))}
      </div>
    </div>
  );
}
