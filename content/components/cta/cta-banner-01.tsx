/**
 * @title "Decision CTA Banner"
 * @description "In-app decision card banner with ambient backdrop glow, typography, and CTA button."
 */
"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaBanner01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-6">
      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-b from-card via-card/90 to-card px-6 py-12 text-center shadow-xs sm:px-12 sm:py-16">
        {/* Ambient Backdrop Glows in Resume Builder tones */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[#3171C6]/15 blur-[90px]" />
          <div className="absolute right-1/4 -bottom-24 size-64 rounded-full bg-[#0055FF]/15 blur-[80px]" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 font-medium text-muted-foreground text-xs shadow-xs">
            <Sparkles className="size-3.5 text-[#3171C6] dark:text-[#38bdf8]" />
            <span>Need Custom Layouts?</span>
          </div>

          <h2 className="font-medium text-2xl text-foreground leading-[1.2] tracking-tight sm:text-3xl md:text-4xl">
            Can't find the exact block you need?
          </h2>

          <p className="max-w-md text-muted-foreground text-sm leading-relaxed sm:text-base">
            All components are completely open-source and easy to customize. Copy, adapt, and build
            with standard Tailwind and shadcn/ui primitives.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              size="default"
              className="inset-shadow-[#e9e8e5] inset-shadow-xs gap-2 rounded-lg border border-[oklch(0.55_0.22_256)] bg-[oklch(0.55_0.22_256)] bg-linear-to-b from-[oklch(0.55_0.22_256)] to-[oklch(0.55_0.22_256)]/80 text-white shadow-xs hover:bg-[oklch(0.55_0.22_256)]/85 active:translate-y-px">
              <span>Start Building Now</span>
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="default"
              className="inset-shadow-white inset-shadow-xs rounded-lg border border-border/80 bg-background bg-linear-to-b from-background to-muted/25 font-medium text-foreground shadow-xs hover:border-border hover:bg-muted/70 hover:text-foreground active:translate-y-px dark:inset-shadow-white/10 dark:border-border/60 dark:bg-card/40 dark:from-card/60 dark:to-card/20 dark:hover:bg-card/80">
              Browse All Categories
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
