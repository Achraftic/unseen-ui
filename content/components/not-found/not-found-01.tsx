/**
 * @title "Slanted Typography 404"
 * @description "Creative 404 page featuring rotated repetition of 'page not found' text and a focal circular back navigation button."
 */
"use client";

import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound01() {
  const repeatCount = 3;
  const message = "page not found";

  return (
    <div className="relative flex min-h-[520px] w-full select-none flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-4 text-center lg:min-h-[620px]">
      <Button
        asChild
        className="group my-14 flex size-28 items-center justify-center rounded-full bg-primary p-0 text-primary-foreground shadow-lg shadow-primary/20 ring-2 ring-primary/20 transition-all hover:bg-primary/90 active:scale-95 sm:my-20 sm:size-32"
        aria-label="Go back to homepage">
        <Link href="/">
          <ArrowUpLeft
            className="size-16 transition-transform duration-300 ease-in-out group-hover:rotate-12 sm:size-20"
            strokeWidth={1.5}
          />
        </Link>
      </Button>

      <div className="grid place-content-end gap-4 lg:flex-1 lg:gap-5">
        {Array.from({ length: repeatCount }).map((_, idx) => (
          <div
            key={idx}
            className="flex rotate-10 gap-2 font-medium text-6xl text-foreground/80 capitalize tracking-tight md:-translate-x-14 md:text-8xl lg:gap-6 lg:text-9xl xl:gap-14 xl:text-[130px] xl:leading-tight">
            {Array.from({ length: 5 }).map((_, innerIdx) => (
              <span key={innerIdx} className="text-nowrap">
                {message}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
