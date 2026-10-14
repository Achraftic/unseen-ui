/**
 * @title "MasterCard Limit Card"
 * @description "Stacked financial card preview with inner curved border mask, balance display, and embossed styling."
 */
"use client";

import * as React from "react";
import { EyeClosed, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CardMaster() {
  const [showBalance, setShowBalance] = React.useState(true);

  return (
    <div className="flex w-full items-center justify-center p-2 sm:py-6">
      <div className="portfolio relative inset-shadow-neutral-400 inset-shadow-sm h-70 w-full max-w-sm overflow-hidden rounded-4xl bg-neutral-800/90 px-3 py-6 shadow-2xl sm:h-74 sm:max-w-md sm:px-5 sm:py-7 dark:inset-shadow-neutral-700">
        <div className="card inset-shadow-neutral-300 inset-shadow-sm h-full w-full rounded-2xl bg-linear-to-tr from-neutral-300 via-neutral-400 to-neutral-300 shadow-2xl shadow-neutral-300 transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:rotate-2 dark:to-neutral-400 dark:shadow-neutral-400">
          <div className="flex items-center justify-between px-3 py-6 text-neutral-100 sm:px-4">
            <div className="flex items-center gap-2">
              <div className="flex">
                <div className="size-3.5 translate-x-1 rounded-full bg-red-600/80" />
                <div className="z-10 size-3.5 rounded-full bg-amber-400/70" />
              </div>
              <h2 className="font-medium text-base text-shadow-sm sm:text-lg">Master Card</h2>
            </div>
            <p className="font-medium text-[11px] sm:text-sm">8213742-2847-03</p>
          </div>
        </div>
        <div className="inner-curve absolute inset-shadow-neutral-600 inset-shadow-sm bottom-0 left-0 z-20 h-2/3 w-full rounded-4xl bg-neutral-700 px-2 py-3.5">
          <div className="inner-curve inset-shadow-neutral-700 inset-shadow-xs size-full rounded-4xl border-2 border-neutral-500/50 border-dashed bg-neutral-600 px-4 pt-6 pb-10 sm:px-5">
            <div className="flex items-center justify-between">
              <div className="inset-shadow-neutral-800 inset-shadow-xs size-4 rounded-full bg-neutral-700" />
              <div className="inset-shadow-neutral-800 inset-shadow-xs size-4 rounded-full bg-neutral-700" />
            </div>
            <div className="relative flex h-full flex-col justify-end">
              <h3 className="my-1.5 font-medium text-base text-neutral-400 sm:my-2 sm:text-lg">
                Limit Card
              </h3>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-light text-lg text-neutral-300">$</span>
                <h1 className="font-medium text-neutral-200 text-xl sm:text-3xl">
                  {showBalance ? "43,093.00" : "•••••••"}
                </h1>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowBalance(!showBalance)}
                  className="size-8 text-neutral-400 hover:bg-neutral-700/50 hover:text-neutral-200"
                  aria-label="Toggle balance visibility">
                  {showBalance ? <EyeClosed size={18} /> : <Eye size={18} />}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
