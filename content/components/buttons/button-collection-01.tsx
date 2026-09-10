/**
 * @title "Button Styles Collection"
 * @description "Custom modern button styles crafted on top of shadcn Button using Tailwind utilities for fancy inset shadows, glass gradients, card pills, and glowing rings."
 */
"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Layers, CreditCard, Flame } from "lucide-react";

export default function ButtonCollection01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Fancy Inset */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Fancy Inset</span>
          <Button className="inset-shadow-background/90 inset-shadow-sm bg-gradient-to-b from-foreground to-foreground/90 text-background shadow-md shadow-muted-foreground/60 dark:inset-shadow-background/40">
            <Sparkles className="size-4" />
            Fancy Button
          </Button>
        </div>

        {/* Glass Tech */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Glass Tech</span>
          <Button
            variant="ghost"
            className="tech-item inset-shadow-muted-foreground/35 inset-shadow-sm inline-flex items-center gap-2 rounded-3xl bg-gradient-to-l from-muted/50 to-background px-5 py-2.5 font-medium text-foreground shadow-sm backdrop-blur transition hover:shadow-md">
            <Layers className="size-4" />
            Glass Button
          </Button>
        </div>

        {/* Gradient Tri-Color Glow */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Gradient Glow</span>
          <Button className="relative overflow-hidden bg-gradient-to-tr from-accent/90 via-primary to-accent/70 text-primary-foreground shadow-md shadow-primary/20 ring-1 ring-primary/30 hover:from-accent hover:to-accent/90 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98]">
            <Flame className="size-4" />
            Gradient Glow
          </Button>
        </div>

        {/* Inset Pill Link */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Inset Pill</span>
          <Button className="inset-shadow-background inset-shadow-sm scale-100 rounded-full bg-gradient-to-b from-foreground/65 to-foreground font-light text-background shadow-md shadow-muted-foreground/60 focus:scale-100 active:scale-95 active:shadow-inner">
            <span>Inset Pill</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        {/* Card Pill */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Card Pill</span>
          <Button className="rounded-full border border-border/40 bg-primary/90 text-primary-foreground shadow hover:bg-primary">
            <CreditCard className="size-4" />
            Card Button
          </Button>
        </div>

        {/* Normal Inverted */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Normal Inverted</span>
          <Button className="bg-foreground text-background shadow-sm hover:bg-background/70 hover:text-foreground">
            Normal Inverted
          </Button>
        </div>

        {/* Default Shadow Glow */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Default Glow</span>
          <Button className="bg-primary text-primary-foreground shadow shadow-primary/20 hover:shadow-primary/40 dark:bg-primary dark:shadow-primary/40 dark:hover:bg-primary/80 dark:hover:shadow-primary/40">
            Primary Glow
          </Button>
        </div>

        {/* Secondary Soft */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Secondary Soft</span>
          <Button
            variant="secondary"
            className="bg-secondary/50 text-secondary-foreground shadow hover:bg-secondary/70 hover:text-secondary-foreground">
            Secondary Soft
          </Button>
        </div>

        {/* Outline Muted */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center">
          <span className="font-mono text-muted-foreground text-xs">Outline Muted</span>
          <Button
            variant="outline"
            className="border border-input/60 text-foreground shadow-xs hover:border-input hover:bg-input/10 dark:border-input dark:bg-input/30 dark:hover:bg-input/50">
            Outline Muted
          </Button>
        </div>
      </div>
    </div>
  );
}
