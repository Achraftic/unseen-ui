/**
 * @title "MasterCard Limit Card"
 * @description "Stacked financial card preview with inner curved border mask, balance display, and embossed styling."
 */
"use client";

import * as React from "react";
import { EyeClosed, Eye } from "lucide-react";

export default function CardMaster() {
  const [showBalance, setShowBalance] = React.useState(true);

  return (
    <div className="w-full py-6 flex items-center justify-center">
      <div className="portfolio relative inset-shadow-neutral-400 inset-shadow-sm h-70 w-full max-w-110 overflow-hidden rounded-4xl bg-neutral-800/90 px-5 py-7 shadow-2xl sm:h-74 dark:inset-shadow-neutral-700">
        <div className="card inset-shadow-neutral-300 inset-shadow-sm h-full w-full rounded-2xl bg-linear-to-tr from-neutral-300 via-neutral-400 to-neutral-300 shadow-2xl shadow-neutral-300 transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:rotate-2 dark:to-neutral-400 dark:shadow-neutral-400">
          <div className="flex items-center justify-between px-4 py-6 text-neutral-100">
            <div className="flex items-center gap-2">
              <div className="flex">
                <div className="size-3.5 translate-x-1 rounded-full bg-red-600/80" />
                <div className="z-40 size-3.5 rounded-full bg-amber-400/70" />
              </div>
              <h2 className="font-medium text-lg text-shadow-sm">Master Card</h2>
            </div>
            <p className="font-medium text-sm">8213742-2847-03</p>
          </div>
        </div>
        <div className="inner-curve absolute inset-shadow-neutral-600 inset-shadow-sm bottom-0 left-0 z-50 h-2/3 w-full rounded-4xl bg-neutral-700 px-2 py-3.5">
          <div className="inner-curve inset-shadow-neutral-700 inset-shadow-xs size-full rounded-4xl border-2 border-neutral-500/50 border-dashed bg-neutral-600 px-5 pt-6 pb-10">
            <div className="flex items-center justify-between">
              <div className="inset-shadow-neutral-800 inset-shadow-xs size-4 rounded-full bg-neutral-700" />
              <div className="inset-shadow-neutral-800 inset-shadow-xs size-4 rounded-full bg-neutral-700" />
            </div>
            <div className="relative flex h-full flex-col justify-end">
              <h3 className="my-2 font-medium text-lg text-neutral-400">Limit Card</h3>
              <span className="absolute bottom-5 -left-2 font-light text-neutral-300">$</span>
              <div className="flex items-center gap-4">
                <h1 className="font-medium text-3xl text-neutral-200">
                  {showBalance ? "43,093.00" : "•••••••"}
                </h1>
                <button
                  type="button"
                  onClick={() => setShowBalance(!showBalance)}
                  className="cursor-pointer text-neutral-400 transition-colors hover:text-neutral-200"
                  aria-label="Toggle balance visibility"
                >
                  {showBalance ? <EyeClosed size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
