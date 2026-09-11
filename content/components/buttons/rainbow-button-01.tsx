/**
 * @title "Rainbow Glow Button"
 * @description "Interactive CTA buttons with multi-color animated rainbow border effects and glowing highlights."
 */
"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function RainbowButton01() {
  return (
    <div className="flex w-full flex-col flex-wrap items-center justify-center gap-4 p-4 sm:flex-row sm:gap-6 sm:p-8">
      {/* Primary Rainbow Glow */}
      <Button
        className={cn(
          "group relative inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-6 font-medium text-foreground text-sm transition-all duration-300 sm:w-auto",
          "border border-transparent bg-background shadow-lg",
          "before:absolute before:-inset-0.5 before:-z-10 before:rounded-xl before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500 before:opacity-75 before:blur-xs before:transition-all before:duration-300 group-hover:before:opacity-100 group-hover:before:blur-sm",
        )}>
        <Sparkles className="size-4 text-purple-400 transition-transform group-hover:rotate-12" />
        <span>Generate with AI</span>
      </Button>

      {/* Dark Theme Accent Rainbow */}
      <Button
        className={cn(
          "group relative inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-6 font-medium text-sm text-white transition-all duration-300 sm:w-auto",
          "border border-border bg-card shadow-md",
          "hover:border-transparent hover:shadow-purple-500/20",
          "before:absolute before:-inset-px before:-z-10 before:rounded-xl before:bg-gradient-to-r before:from-cyan-400 before:via-blue-500 before:to-indigo-500 before:opacity-0 before:transition-opacity group-hover:before:opacity-100",
        )}>
        <span>Explore Collection</span>
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Button>
    </div>
  );
}
