"use client";

import Link from "next/link";

export default function Footer01() {
  return (
    <footer className="w-full border-zinc-200 border-t bg-white py-10 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md bg-blue-600 font-bold text-white text-xs shadow-xs">
            R
          </span>
          <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
            ResumeBuilder
          </span>
          <span className="text-zinc-400">|</span>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Templates
          </Link>
          <Link href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Examples
          </Link>
          <Link href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Pricing
          </Link>
          <Link href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Privacy Policy
          </Link>
          <Link href="#" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
