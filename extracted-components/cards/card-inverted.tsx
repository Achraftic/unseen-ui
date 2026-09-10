"use client";

import { ArrowUpRight } from "lucide-react";

export default function CardInverted() {
  const tags = ["Accessible", "Customizable", "Open Source"];

  return (
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {/* Curved background shape */}
      <div className="min-h-64 min-w-72 bg-zinc-50 dark:bg-zinc-800/60" />

      {/* Blue Ambient Glows */}
      <div className="pointer-events-none absolute right-0 bottom-0 size-32 rounded-full bg-blue-600/70 blur-2xl" />
      <div className="pointer-events-none absolute top-40 right-0 size-28 rounded-full bg-sky-400/20 blur-2xl" />

      {/* Action Button Pill */}
      <div className="group absolute top-3 right-3 z-20 grid size-12 cursor-pointer place-items-center rounded-full bg-blue-600 shadow-md transition-transform hover:scale-105 active:scale-95">
        <ArrowUpRight
          size={24}
          strokeWidth={2}
          className="text-white transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>

      {/* Card Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 text-left">
        <span className="font-semibold text-blue-600 text-xs uppercase tracking-wider dark:text-blue-400">
          Explore Blocks
        </span>
        <h2 className="font-medium text-2xl text-zinc-900 leading-snug dark:text-zinc-100">
          Discover Why Developers Love ShadowUI
        </h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="rounded-md border border-zinc-200 bg-white/80 px-2 py-0.5 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
