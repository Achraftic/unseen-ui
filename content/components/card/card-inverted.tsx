/**
 * @title "Inverted Corner Card"
 * @description "Curved inverted radius corner card with ambient glowing lighting and arrow action."
 */
"use client";

import { ArrowUpRight } from "lucide-react";

export default function CardInverted() {
  const tags = ["Accessible", "Customizable", "Open Source"];

  return (
    <div className="relative z-0 overflow-hidden rounded-3xl">
      <div className="inverted-radius min-h-60 min-w-70 bg-stone-50 dark:bg-stone-800" />
      <div className="absolute right-0 bottom-0 size-30 rounded-full bg-primary/80 blur-2xl" />
      <div className="absolute top-40 right-0 size-30 rounded-full bg-foreground/10 blur-2xl" />
      <div className="group absolute top-0 right-2 z-20 grid size-14 cursor-pointer place-items-center rounded-full bg-primary">
        <ArrowUpRight
          size={42}
          strokeWidth={1.3}
          className="transform cursor-pointer text-primary-foreground/80 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-between p-4 text-left">
        <span className="font-medium text-card-foreground text-sm">Explore Components</span>
        <h2 className="font-light text-3xl text-card-foreground leading-tight">
          Discover Why People Love Us
        </h2>
        <div className="space-x-2 text-muted-foreground text-xs">
          {tags.map((tag, i) => (
            <span key={i}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
