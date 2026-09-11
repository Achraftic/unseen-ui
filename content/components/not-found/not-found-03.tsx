/**
 * @title "Atmospheric Sky Glow 404"
 * @description "High-impact 404 layout with ambient electric blue radial sky glow, giant numeric display, logo mark, and dual action buttons."
 */
"use client";

import Link from "next/link";
import { ArrowLeft, House } from "lucide-react";
import { Button } from "@/components/ui/button";

function SkyGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Top Fade */}
      <div className="absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-background via-background/60 to-transparent" />

      {/* Radial Sky Glow using authentic Resume Builder electric blue tones */}
      <div className="absolute top-1/2 left-1/2 h-[360px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-radial from-[#3171C6]/35 via-[#0055FF]/15 to-transparent opacity-75 blur-3xl sm:w-[950px]" />
      <div className="absolute top-1/2 -left-16 h-[300px] w-[460px] -translate-y-1/2 rounded-full bg-[#3171C6]/20 opacity-55 blur-[100px]" />
      <div className="absolute top-1/2 -right-16 h-[320px] w-[480px] -translate-y-1/2 rounded-full bg-[#0055FF]/25 opacity-65 blur-[110px]" />

      {/* Horizon Line */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#0055FF]/40 to-transparent" />
    </div>
  );
}

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none">
      <path
        d="M 100 136 C 111.046 136 120 144.954 120 156 L 120 256 L 100 256 C 44.772 256 0 211.228 0 156 L 0 136 Z M 256 256 L 136 256 L 136 156 C 136 144.954 144.954 136 156 136 L 256 136 Z M 120 100 C 120 111.046 111.046 120 100 120 L 0 120 L 0 100 C 0 44.772 44.772 0 100 0 L 120 0 Z M 156 0 C 211.228 0 256 44.772 256 100 L 256 120 L 156 120 C 144.954 120 136 111.046 136 100 L 136 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function NotFound03() {
  return (
    <div className="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background p-6 sm:p-12 md:p-16 lg:min-h-[640px]">
      <SkyGlow />

      <div className="pointer-events-none flex w-full select-none justify-end">
        <span className="font-light text-[120px] text-foreground/15 leading-none sm:text-[180px] md:text-[240px] lg:text-[280px]">
          404
        </span>
      </div>

      <div className="relative z-10 flex w-full flex-col gap-5 text-start">
        <LogoIcon className="size-8 shrink-0 text-foreground" />
        <p className="max-w-md font-normal text-2xl text-foreground leading-tight tracking-tight sm:max-w-2xl sm:text-3xl md:text-4xl">
          We looked everywhere, but couldn&apos;t find the page you&apos;re looking for.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              if (typeof window !== "undefined") window.history.back();
            }}
            className="inset-shadow-white inset-shadow-xs gap-2 rounded-lg border border-border/80 bg-background bg-linear-to-b from-background to-muted/25 font-medium text-foreground shadow-xs hover:border-border hover:bg-muted/70 hover:text-foreground active:translate-y-px dark:inset-shadow-white/10 dark:border-border/60 dark:bg-card/40 dark:from-card/60 dark:to-card/20 dark:hover:bg-card/80">
            <ArrowLeft className="size-4" />
            <span>Go Back</span>
          </Button>

          <Button
            size="lg"
            asChild
            className="inset-shadow-[#e9e8e5] inset-shadow-xs gap-2 rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            <Link href="/">
              <House className="size-4" />
              <span>Back to Dashboard</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
