/**
 * @title "Ambient Sky Glow Hero"
 * @description "Atmospheric ambient radial lighting backdrop with horizon line and subtle gradient fades."
 */
"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SkyGlow01() {
  return (
    <div className="relative flex min-h-[460px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-6 text-center sm:p-12">
      {/* Top Fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-background via-background/60 to-transparent" />

      {/* Radial Sky Glow using authentic Resume Builder electric blue tones */}
      <div className="pointer-events-none absolute -top-16 left-1/2 h-[340px] w-[700px] -translate-x-1/2 rounded-[100%] bg-radial from-[#3171C6]/35 via-[#0055FF]/15 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -top-24 -left-16 h-[280px] w-[460px] rounded-full bg-[#3171C6]/20 blur-[90px]" />
      <div className="pointer-events-none absolute -top-24 -right-16 h-[300px] w-[480px] rounded-full bg-[#0055FF]/25 blur-[100px]" />

      {/* Horizon Line */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#0055FF]/40 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-20 flex max-w-2xl flex-col items-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 font-medium text-muted-foreground text-xs shadow-xs backdrop-blur-md">
          <Sparkles className="size-3.5 text-[#3171C6] dark:text-[#38bdf8]" />
          <span>Next Generation UI Blocks</span>
        </div>

        <h1 className="font-medium text-3xl text-foreground leading-[1.15] tracking-tight sm:text-4xl md:text-5xl">
          Atmospheric Lighting for Modern Web Apps
        </h1>

        <p className="max-w-xl text-muted-foreground text-sm leading-relaxed sm:text-base">
          Craft immersive landing experiences with multi-point radial gradients, horizon line
          accents, and clean typographic hierarchy.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            size="default"
            className="inset-shadow-[#e9e8e5] inset-shadow-xs gap-2 rounded-lg border border-[oklch(0.55_0.22_256)] bg-[oklch(0.55_0.22_256)] bg-linear-to-b from-[oklch(0.55_0.22_256)] to-[oklch(0.55_0.22_256)]/80 text-white shadow-xs hover:bg-[oklch(0.55_0.22_256)]/85 active:translate-y-px">
            <span>Explore Collection</span>
            <ArrowRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="default"
            className="inset-shadow-white inset-shadow-xs rounded-lg border border-border/80 bg-background bg-linear-to-b from-background to-muted/25 font-medium text-foreground shadow-xs hover:border-border hover:bg-muted/70 hover:text-foreground active:translate-y-px dark:inset-shadow-white/10 dark:border-border/60 dark:bg-card/40 dark:from-card/60 dark:to-card/20 dark:hover:bg-card/80">
            View Documentation
          </Button>
        </div>
      </div>
    </div>
  );
}
