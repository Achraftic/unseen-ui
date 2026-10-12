/**
 * @title "Modern SaaS Hero"
 * @description "Impactful landing page hero section with pill badges, strong typography, dual CTA buttons, and ambient glow."
 */
"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero01() {
  return (
    <section className="relative py-10 sm:py-16 md:py-24">
      {/* Background Ambient Glow */}

      <img
        src="https://images.unsplash.com/photo-1699901853492-8bc942fc6a5c?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Studio portrait backdrop preview"
        className="absolute top-20 left-0 z-0 hidden h-40 w-32 -rotate-8 rounded-2xl object-cover sm:block md:-left-20 md:h-52 md:w-44 lg:-left-40 lg:h-70 lg:w-60"
      />

      <img
        src="https://images.unsplash.com/photo-1649058047388-b49c028df9ac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHN0dWRpbyUyMHBvcnRyYWl0fGVufDB8fDB8fHww"
        alt="Creative design showcase portrait"
        className="absolute top-20 right-0 z-0 hidden h-40 w-32 -rotate-8 rounded-2xl object-cover sm:block md:-right-20 md:h-52 md:w-44 lg:-right-40 lg:h-70 lg:w-60"
      />

      <div className="relative z-50 mx-auto max-w-3xl px-3 text-center sm:px-6">
        {/* Hero Title */}
        <h1 className="flex flex-wrap items-center justify-center gap-2 font-medium text-2xl text-foreground tracking-tight sm:text-4xl">
          Build polished
          <img
            src="https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JhZGllbnQlMjBub2lzZXxlbnwwfHwwfHx8MA%3D%3D"
            alt="Gradient badge"
            className="size-10 rounded-lg shadow-3xl ring-2 ring-primary/12"
          />{" "}
          applications
          <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            at lightning speed
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-sm sm:mt-6 sm:text-base sm:leading-relaxed">
          Production-ready, copy-and-paste UI blocks and templates. Fully customizable, accessible,
          and designed for seamless integration with your Next.js and Tailwind CSS projects.
        </p>

        {/* Actions */}
        <div className="mx-auto mt-8 flex w-full max-w-xs flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4">
          <Button className="w-full rounded-xl sm:w-auto">
            <span>Explore Registry</span>
            <ArrowRight className="size-4" />
          </Button>

          <Button variant="outline" className="w-full rounded-xl sm:w-auto">
            View Components
          </Button>
        </div>

        {/* Social Proof / Stats preview */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 pt-4 text-muted-foreground text-xs sm:mt-12 sm:gap-8">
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
