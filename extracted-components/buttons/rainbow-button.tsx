"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RainbowButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 p-8">
      {/* Light/Dark Rainbow Glow Button */}
      <button
        type="button"
        className={cn(
          "group relative inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 font-medium text-sm transition-all duration-300",
          "border border-zinc-200/80 bg-white text-zinc-900 shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100",
          "before:absolute before:-inset-0.5 before:-z-10 before:rounded-xl before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500 before:opacity-75 before:blur-xs before:transition-all before:duration-300 group-hover:before:opacity-100 group-hover:before:blur-sm",
        )}>
        <Sparkles className="size-4 text-purple-500 transition-transform group-hover:rotate-12" />
        <span>Generate with AI</span>
      </button>

      {/* Blue / Cyan Accent Rainbow Button */}
      <button
        type="button"
        className={cn(
          "group relative inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 font-medium text-sm text-white transition-all duration-300",
          "border border-zinc-800 bg-zinc-900 shadow-md",
          "hover:border-transparent hover:shadow-blue-500/20",
          "before:absolute before:-inset-px before:-z-10 before:rounded-xl before:bg-gradient-to-r before:from-cyan-400 before:via-blue-500 before:to-indigo-500 before:opacity-0 before:transition-opacity group-hover:before:opacity-100",
        )}>
        <span>Explore Collection</span>
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
