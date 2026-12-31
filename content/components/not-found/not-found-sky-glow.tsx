/**
 * @title "Sky Glow 404"
 * @description "High-impact 404 layout with ambient electric blue radial sky glow, giant numeric display, logo mark, and dual action buttons."
 */
"use client";

import Link from "next/link";
import { ArrowLeft, House } from "lucide-react";
import { Button } from "@/components/ui/button";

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

export default function NotFoundSkyGlow() {
  return (
    <div className="bg-background relative flex min-h-[min(480px,100dvh)] w-full flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-12 md:p-16 lg:min-h-[640px]">
      <div className="pointer-events-none flex w-full justify-end select-none">
        <span className="text-foreground/15 text-[80px] leading-none font-light sm:text-[180px] md:text-[240px] lg:text-[280px]">
          404
        </span>
      </div>

      <div className="relative z-10 flex w-full flex-col gap-5 text-start">
        <LogoIcon className="text-foreground size-8 shrink-0" />
        <p className="text-foreground max-w-md text-2xl leading-tight font-normal tracking-tight sm:max-w-2xl sm:text-3xl md:text-4xl">
          We looked everywhere, but couldn&apos;t find the page you&apos;re looking for.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              if (typeof window !== "undefined") window.history.back();
            }}
            className="border-border/80 bg-background from-background to-muted/25 text-foreground hover:border-border hover:bg-muted/70 hover:text-foreground dark:border-border/60 dark:bg-card/40 dark:from-card/60 dark:to-card/20 dark:hover:bg-card/80 gap-2 rounded-md border bg-linear-to-b font-medium shadow-xs inset-shadow-xs inset-shadow-white active:translate-y-px dark:inset-shadow-white/10">
            <ArrowLeft className="size-4" />
            <span>Go Back</span>
          </Button>

          <Button size="lg" asChild>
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
