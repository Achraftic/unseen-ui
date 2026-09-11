/**
 * @title "Modern SaaS Hero"
 * @description "Impactful landing page hero section with pill badges, strong typography, dual CTA buttons, and ambient glow."
 */
"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero01() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="size-96 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        {/* Hero Title */}
        <h1 className="font-bold text-3xl text-foreground tracking-tight sm:text-5xl lg:text-7xl">
          Build polished applications{" "}
          <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            at lightning speed
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-sm sm:mt-6 sm:text-lg sm:leading-relaxed">
          Production-ready, copy-and-paste UI blocks and templates. Fully customizable, accessible,
          and designed for seamless integration with your Next.js and Tailwind CSS projects.
        </p>

        {/* Actions */}
        <div className="mx-auto mt-8 flex w-full max-w-xs flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4">
          <Button size="lg" className="w-full gap-2 rounded-xl px-6 sm:w-auto">
            <span>Explore Registry</span>
            <ArrowRight className="size-4" />
          </Button>

          <Button size="lg" variant="outline" className="w-full rounded-xl px-6 sm:w-auto">
            View Components
          </Button>
        </div>

        {/* Social Proof / Stats preview */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 border-border/60 border-t pt-8 text-muted-foreground text-xs sm:mt-16 sm:gap-8">
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">20+</span>
            <span>Pre-built Blocks</span>
          </div>
          <div className="hidden h-3 w-px bg-border sm:block" />
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">100%</span>
            <span>Open Source & TypeScript</span>
          </div>
          <div className="hidden h-3 w-px bg-border sm:block" />
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">v4</span>
            <span>Tailwind CSS Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}
