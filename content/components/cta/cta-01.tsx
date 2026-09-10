/**
 * @title "Call to Action Banner"
 * @description "Centered call to action section with compelling copy, ambient glow, and dual action buttons."
 */
"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Cta01() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center md:px-16">
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="size-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-2xl space-y-4">
        <span className="font-medium text-primary text-xs uppercase tracking-wider">
          Start Building Now
        </span>
        <h2 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
          Ready to elevate your user interface?
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
          Join thousands of developers using ShadowUI components to deliver high-quality, accessible
          interfaces in record time.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button size="lg" className="gap-2 rounded-xl px-6">
            <span>Explore Documentation</span>
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-xl px-6">
            Browse All Blocks
          </Button>
        </div>
      </div>
    </section>
  );
}
