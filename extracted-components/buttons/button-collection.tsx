"use client";

import { Sparkles, ArrowRight, Layers, CreditCard, Flame } from "lucide-react";
import { Button } from "../ui/button";

export default function ButtonCollection() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* 1. Fancy Inset */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Fancy Inset</span>
          <Button className="inset-shadow-sm inset-shadow-white/40 bg-zinc-900 text-white shadow-md hover:bg-zinc-800 dark:inset-shadow-black/20 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
            <Sparkles className="size-4" />
            Fancy Button
          </Button>
        </div>

        {/* 2. Glass Tech */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Glass Tech</span>
          <Button
            variant="ghost"
            className="inset-shadow-sm inset-shadow-zinc-300/40 inline-flex items-center gap-2 rounded-3xl border border-zinc-200/80 bg-gradient-to-l from-zinc-100 to-white px-5 py-2.5 font-medium text-zinc-900 shadow-sm backdrop-blur transition hover:shadow-md dark:border-zinc-700/80 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100">
            <Layers className="size-4" />
            Glass Button
          </Button>
        </div>

        {/* 3. Gradient Tri-Color Glow (Blue Accent) */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Gradient Glow</span>
          <Button className="relative overflow-hidden bg-gradient-to-tr from-blue-700 via-blue-600 to-sky-500 text-white shadow-blue-500/30 shadow-md ring-1 ring-blue-400/40 hover:from-blue-600 hover:to-sky-400 hover:shadow-blue-500/40 hover:shadow-lg active:scale-[0.98]">
            <Flame className="size-4" />
            Gradient Glow
          </Button>
        </div>

        {/* 4. Inset Pill Link */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Inset Pill</span>
          <Button className="inset-shadow-sm inset-shadow-white/40 scale-100 rounded-full bg-gradient-to-b from-zinc-800 to-zinc-950 font-light text-white shadow-md hover:from-zinc-700 hover:to-zinc-900 focus:scale-100 active:scale-95 dark:inset-shadow-black/20 dark:from-zinc-100 dark:to-zinc-300 dark:text-zinc-900">
            <span>Inset Pill</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        {/* 5. Card Pill */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Card Pill</span>
          <Button className="rounded-full border border-blue-400/30 bg-blue-600 text-white shadow-sm hover:bg-blue-700">
            <CreditCard className="size-4" />
            Card Button
          </Button>
        </div>

        {/* 6. Normal Inverted */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Normal Inverted
          </span>
          <Button className="bg-zinc-900 text-white shadow-xs hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
            Normal Inverted
          </Button>
        </div>

        {/* 7. Blue Primary Glow */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Blue Glow</span>
          <Button className="bg-blue-600 text-white shadow-blue-600/30 shadow-lg hover:bg-blue-700 hover:shadow-blue-600/50">
            Blue Primary
          </Button>
        </div>

        {/* 8. Secondary Soft */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Secondary Soft</span>
          <Button
            variant="secondary"
            className="bg-zinc-100 text-zinc-800 shadow-xs hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700">
            Secondary Soft
          </Button>
        </div>

        {/* 9. Outline Muted */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 text-center shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Outline Muted</span>
          <Button
            variant="outline"
            className="border-zinc-300 text-zinc-800 shadow-xs hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800">
            Outline Muted
          </Button>
        </div>
      </div>
    </div>
  );
}
