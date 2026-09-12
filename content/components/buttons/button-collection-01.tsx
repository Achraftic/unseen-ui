/**
 * @title "Button Styles Collection"
 * @description "Custom modern button styles crafted with Tailwind utilities for tactile inset shadows, aurora refraction beams, electric gradients, glass depth, and glowing rings."
 */
"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, AlertCircle } from "lucide-react";

export default function ButtonCollection01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Aurora Beam */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Aurora Beam</span>
          <Button className="relative inset-shadow-sm inset-shadow-white/40 h-10 overflow-hidden rounded-full border-0 bg-[#8347E9] px-6 font-medium text-white shadow-[#8347E9]/50 shadow-lg ring-2 ring-[#8347E9] transition-all hover:bg-[#7335DB] active:translate-y-px">
            <span className="pointer-events-none absolute bottom-0 h-2 w-full rotate-8 bg-white/80 blur-xs" />
            <span>Get Started Free</span>
          </Button>
        </div>

        {/* Tactile Gradient */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tactile Gradient</span>
          <Button className="inset-shadow-[#e9e8e5] inset-shadow-xs h-9 rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] px-4 font-medium text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            <span>Primary Action</span>
          </Button>
        </div>

        {/* Elevated Inset */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Elevated Inset</span>
          <Button className="inset-shadow-background/90 inset-shadow-sm h-9 rounded-lg bg-gradient-to-b from-foreground to-foreground/90 px-4 font-medium text-background shadow-md shadow-muted-foreground/40 hover:from-foreground/95 hover:to-foreground dark:inset-shadow-background/40">
            <span>Confirm Order</span>
          </Button>
        </div>

        {/* Frosted Glass */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Frosted Glass</span>
          <Button
            variant="ghost"
            className="inset-shadow-muted-foreground/35 inset-shadow-sm h-9 rounded-3xl bg-gradient-to-l from-muted/50 to-background px-5 font-medium text-foreground shadow-xs backdrop-blur hover:shadow-md">
            <span>View Details</span>
          </Button>
        </div>

        {/* Ambient Radiant */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Ambient Radiant</span>
          <Button className="relative h-9 overflow-hidden rounded-lg bg-gradient-to-tr from-white via-[#8347E9] to-white px-4 font-medium text-white ring-1 ring-[#8347E9]">
            <span>Upgrade Plan</span>
          </Button>
        </div>

        {/* Tactile Pill */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tactile Pill</span>
          <Button className="inset-shadow-background inset-shadow-sm h-9 gap-1.5 rounded-full bg-gradient-to-b from-foreground/65 to-foreground px-5 font-light text-background shadow-md shadow-muted-foreground/50 focus:scale-100 active:scale-95 active:shadow-inner">
            <span>Continue</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        {/* Pill Secondary */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Pill Secondary</span>
          <Button
            variant="secondary"
            className="inset-shadow-foreground/10 inset-shadow-sm h-10 gap-1.5 rounded-full border border-border/80 px-6 font-medium text-secondary-foreground shadow-xs hover:bg-secondary/80 active:translate-y-px">
            <span>Book a Demo</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        {/* Pill Outline */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Pill Outline</span>
          <Button
            variant="outline"
            className="inset-shadow-sm inset-shadow-white/20 h-10 rounded-full border border-border/90 bg-background/80 px-6 font-medium text-foreground backdrop-blur-xs transition-all hover:border-[#8347E9]/40 hover:bg-muted/60 active:translate-y-px dark:inset-shadow-white/5">
            <span>Documentation</span>
          </Button>
        </div>

        {/* Soft Destructive */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Soft Destructive</span>
          <Button
            variant="destructive"
            className="h-9 gap-1.5 rounded-lg border border-destructive/20 bg-destructive/10 px-4 font-medium text-destructive shadow-xs hover:bg-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30">
            <AlertCircle className="size-4" />
            <span>Delete Account</span>
          </Button>
        </div>

        {/* Tangerine Accent */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tangerine Accent</span>
          <Button className="h-10 rounded-lg border border-[#FB4623] bg-[#FB4623] px-6 font-medium text-white transition-all hover:bg-[#E53E1F] active:translate-y-px">
            <span>Explore Services</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
