/**
 * @title "Slanted 404"
 * @description "Creative 404 page featuring rotated repetition of 'page not found' text and a focal circular back navigation button."
 * @new
 */
"use client";

import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundSlanted() {
  const repeatCount = 3;
  const message = "page not found";

  return (
    <div className="border-border bg-background relative flex min-h-[min(520px,100dvh)] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border p-4 text-center select-none lg:min-h-[620px]">
      <Button
        asChild
        className="group bg-primary text-primary-foreground shadow-primary/20 ring-primary/20 hover:bg-primary/90 my-14 flex size-28 items-center justify-center rounded-full p-0 shadow-lg ring-2 transition-all active:scale-95 sm:my-20 sm:size-32"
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
            className="text-foreground/80 flex rotate-10 gap-2 text-6xl font-medium tracking-tight capitalize md:-translate-x-14 md:text-8xl lg:gap-6 lg:text-9xl xl:gap-14 xl:text-[130px] xl:leading-tight">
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
