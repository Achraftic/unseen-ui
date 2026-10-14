/**
 * @title "Inverted Corner Card"
 * @description "Curved inverted radius corner card with ambient glowing lighting and arrow action."
 */
"use client";

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CardInverted() {
  const tags = ["Accessible", "Customizable", "Open Source"];

  return (
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded-3xl">
      <div className="inverted-radius min-h-60 w-full bg-card text-card-foreground" />
      {/* Ambient hardcoded glowing gradients */}
      <div className="absolute right-0 bottom-0 size-32 rounded-full bg-gradient-to-tl from-[#0055FF]/70 via-[#3171C6]/40 to-transparent blur-2xl" />
      <div className="absolute top-36 right-0 size-28 rounded-full bg-gradient-to-bl from-[#0055FF]/30 to-[#3171C6]/20 blur-2xl" />
      <Button
        type="button"
        size="icon"
        aria-label="Explore components"
        className="group absolute top-0 right-2 z-20 size-14 cursor-pointer rounded-full border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[#004BD9] active:scale-95">
        <ArrowUpRight
          size={36}
          strokeWidth={1.75}
          className="transform text-white transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Button>

      <div className="absolute inset-0 z-10 flex flex-col justify-between p-5 text-left">
        <span className="font-medium text-foreground text-sm">Explore Components</span>
        <h2 className="font-medium text-2xl text-foreground leading-tight sm:text-3xl">
          Discover Why People Love Us
        </h2>
        <div className="flex flex-wrap gap-2 text-muted-foreground text-xs">
          {tags.map((tag) => (
            <span key={tag} className="rounded-md bg-muted/30 px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
