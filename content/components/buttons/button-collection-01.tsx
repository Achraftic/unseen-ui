/**
 * @title "Button Styles Collection"
 * @description "Custom modern button styles crafted with Tailwind utilities for tactile inset shadows, electric blue gradients, glass depth, and glowing rings."
 */
"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Layers, CreditCard, Flame, AlertCircle, Check } from "lucide-react";

export default function ButtonCollection01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Resume Builder Electric Blue Primary */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Resume Builder Primary</span>
          <Button className="inset-shadow-[#e9e8e5] inset-shadow-xs h-9 gap-1.5 rounded-lg border border-[oklch(0.55_0.22_256)] bg-[oklch(0.55_0.22_256)] bg-linear-to-b from-[oklch(0.55_0.22_256)] to-[oklch(0.55_0.22_256)]/80 px-4 font-medium text-white shadow-xs hover:bg-[oklch(0.55_0.22_256)]/85 active:translate-y-px">
            <Sparkles className="size-4" />
            <span>Start Building</span>
          </Button>
        </div>

        {/* Resume Builder Glass Outline */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Resume Builder Outline</span>
          <Button
            variant="outline"
            className="inset-shadow-white inset-shadow-xs h-9 gap-1.5 rounded-lg border border-border/80 bg-background bg-linear-to-b from-background to-muted/25 px-4 font-medium text-foreground shadow-xs hover:border-border hover:bg-muted/70 hover:text-foreground active:translate-y-px dark:inset-shadow-white/10 dark:border-border/60 dark:bg-card/40 dark:from-card/60 dark:to-card/20 dark:hover:bg-card/80">
            <span>View Templates</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>

        {/* Resume Builder Secondary */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Resume Builder Secondary</span>
          <Button
            variant="secondary"
            className="inset-shadow-white/70 inset-shadow-xs h-9 gap-1.5 rounded-lg border border-border/70 bg-linear-to-b bg-secondary from-secondary to-[color-mix(in_oklch,var(--secondary),var(--foreground)_3%)] px-4 font-medium text-secondary-foreground shadow-xs hover:border-border hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)] hover:text-secondary-foreground active:translate-y-px dark:inset-shadow-white/10 dark:border-border/50">
            <Check className="size-4" />
            <span>Save Changes</span>
          </Button>
        </div>

        {/* Fancy Inset (Obsidian) */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Fancy Inset</span>
          <Button className="inset-shadow-background/90 inset-shadow-sm h-9 gap-1.5 rounded-lg bg-gradient-to-b from-foreground to-foreground/90 px-4 font-medium text-background shadow-md shadow-muted-foreground/40 hover:from-foreground/95 hover:to-foreground dark:inset-shadow-background/40">
            <Sparkles className="size-4" />
            <span>Fancy Button</span>
          </Button>
        </div>

        {/* Glass Tech */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Glass Tech</span>
          <Button
            variant="ghost"
            className="inset-shadow-muted-foreground/35 inset-shadow-sm h-9 gap-2 rounded-3xl bg-gradient-to-l from-muted/50 to-background px-5 font-medium text-foreground shadow-xs backdrop-blur hover:shadow-md">
            <Layers className="size-4" />
            <span>Glass Button</span>
          </Button>
        </div>

        {/* Gradient Tri-Color Glow */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Gradient Glow</span>
          <Button className="relative h-9 gap-1.5 overflow-hidden rounded-lg bg-gradient-to-tr from-accent/90 via-primary to-accent/70 px-4 font-medium text-primary-foreground shadow-md shadow-primary/20 ring-1 ring-primary/30 hover:from-accent hover:to-accent/90 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98]">
            <Flame className="size-4" />
            <span>Gradient Glow</span>
          </Button>
        </div>

        {/* Inset Pill Link */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Inset Pill</span>
          <Button className="inset-shadow-background inset-shadow-sm h-9 gap-1.5 rounded-full bg-gradient-to-b from-foreground/65 to-foreground px-5 font-light text-background shadow-md shadow-muted-foreground/50 focus:scale-100 active:scale-95 active:shadow-inner">
            <span>Inset Pill</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        {/* Card Pill */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Card Pill</span>
          <Button className="h-9 gap-1.5 rounded-full border border-border/40 bg-primary/90 px-4 font-medium text-primary-foreground shadow hover:bg-primary">
            <CreditCard className="size-4" />
            <span>Card Button</span>
          </Button>
        </div>

        {/* Soft Destructive */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Destructive Soft</span>
          <Button
            variant="destructive"
            className="h-9 gap-1.5 rounded-lg border border-destructive/20 bg-destructive/10 px-4 font-medium text-destructive shadow-xs hover:bg-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30">
            <AlertCircle className="size-4" />
            <span>Delete Item</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
