/**
 * @title "Button Styles Collection"
 * @description "Custom modern button styles crafted with Tailwind utilities for tactile inset shadows, aurora refraction beams, electric gradients, glass depth, and glowing rings."
 */
"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, AlertCircle, ArrowUpRight } from "lucide-react";

export default function ButtonCollection01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Aurora Beam */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Aurora Beam</span>
          <Button className="relative inset-shadow-sm inset-shadow-white/40 h-10 overflow-hidden rounded-full border-0 bg-[#8347E9] px-6 text-white shadow-[#8347E9]/50 shadow-lg ring-2 ring-[#8347E9] transition-all hover:bg-[#7335DB] active:translate-y-px">
            <span className="pointer-events-none absolute bottom-0 h-2 w-full rotate-8 bg-white/80 blur-xs" />
            <span>Get Started Free</span>
          </Button>
        </div>

        {/* Tactile Gradient */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tactile Gradient</span>
          <Button className="inset-shadow-[#e9e8e5] inset-shadow-xs rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] px-4 text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            <span>Primary Action</span>
          </Button>
        </div>

        {/* Frosted Glass */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Frosted Glass</span>
          <Button
            variant="ghost"
            className="inset-shadow-muted-foreground/35 inset-shadow-sm rounded-3xl bg-gradient-to-l from-muted/50 to-background px-5 text-foreground shadow-md backdrop-blur">
            <span>View Details</span>
          </Button>
        </div>

        {/* Ambient Radiant */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Ambient Radiant</span>
          <Button className="relative overflow-hidden rounded-lg bg-gradient-to-tr from-white via-[#8347E9] to-white px-4 text-white ring-1 ring-[#8347E9]">
            <span>Upgrade Plan</span>
          </Button>
        </div>

        {/* Tactile Pill */}

        {/* Soft Destructive */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Soft Destructive</span>
          <Button
            variant="destructive"
            className="inset-shadow-destructive/20 inset-shadow-sm gap-1.5 rounded-lg border border-destructive/10 bg-destructive/10 px-4 text-destructive shadow-destructive/5 shadow-md hover:bg-destructive/13 dark:inset-shadow-destructive/60 dark:bg-destructive/20 dark:hover:bg-destructive/30">
            <AlertCircle className="size-4" />
            <span>Delete Account</span>
          </Button>
        </div>

        {/* Tactile Wrap Pill */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tactile Wrap Pill</span>
          <Button
            variant="ghost"
            className="group h-auto rounded-full border border-border/80 bg-card p-2 pr-3 text-card-foreground shadow-foreground/5 shadow-md outline-4 outline-border/20 backdrop-blur-md transition-all duration-300 hover:border-border hover:bg-card hover:shadow-lg active:scale-[0.98]">
            <div className="inset-shadow-primary-foreground/30 inset-shadow-xs flex h-9 items-center justify-center rounded-full bg-primary px-3.5 text-primary-foreground tracking-tight shadow-xs">
              <span>Get Started</span>
            </div>
            <div className="flex size-6 items-center justify-center rounded-full border-2 border-foreground/70 text-card-foreground transition-all duration-300 ease-in-out group-hover:ml-1 group-hover:border-foreground">
              <ArrowRight className="size-3.5 transition-transform duration-300 ease-in-out group-hover:rotate-45" />
            </div>
          </Button>
        </div>

        {/* Solar Beam */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Solar Beam</span>
          <Button className="relative inset-shadow-sm inset-shadow-white/80 h-10 overflow-hidden rounded-full border-0 bg-[#FF5C00] px-6 text-white shadow-[#FF5C00]/45 shadow-lg ring-2 ring-[#FF5C00] transition-all hover:bg-[#E65000] active:translate-y-px">
            <span className="pointer-events-none absolute bottom-0 h-2 w-16 rotate-0 rounded-t-full bg-white blur-sm" />
            <span>Get Started Free</span>
          </Button>
        </div>
        {/* Editorial Pill */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Editorial Pill</span>
          <Button
            variant="ghost"
            className="group relative h-auto cursor-pointer items-center gap-0.5 rounded-full border border-primary p-1! hover:bg-transparent dark:border-primary">
            <span className="rounded-full bg-primary p-3 px-4 font-serif text-primary-foreground text-sm italic">
              Book a call
            </span>

            <div className="flex aspect-square w-max items-center justify-center rounded-full border border-primary bg-primary p-2 text-primary-foreground">
              <ArrowUpRight
                size={20}
                className="transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px"
              />
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}
