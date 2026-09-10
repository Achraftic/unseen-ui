"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { Button } from "../ui/button";

export default function Header02() {
  const [isOpen, setIsOpen] = React.useState(false);

  const links = [
    { label: "Resumes", href: "#" },
    { label: "Cover Letters", href: "#" },
    { label: "Templates", href: "#" },
    { label: "Pricing", href: "#" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-zinc-200 border-b bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg text-zinc-900 dark:text-zinc-100">
            <span className="flex size-7 items-center justify-center rounded-lg bg-blue-600 font-bold text-white text-xs shadow-sm">
              R
            </span>
            <span>ResumeBuilder</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-medium text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative flex items-center">
            <Search className="absolute left-3 size-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search templates..."
              className="h-9 w-52 rounded-full border border-zinc-200 bg-zinc-50 pr-4 pl-9 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>

          <Button variant="ghost" size="sm">
            Sign In
          </Button>
          <Button size="sm" className="bg-blue-600 text-white shadow-sm hover:bg-blue-700">
            Create Resume
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            aria-label="Toggle navigation menu">
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-3 border-zinc-200 border-t bg-white p-4 md:hidden dark:border-zinc-800 dark:bg-zinc-900">
          <div className="relative flex items-center">
            <Search className="absolute left-3 size-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search..."
              className="h-9 w-full rounded-md border border-zinc-200 bg-zinc-50 pr-4 pl-9 text-xs text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-medium text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 border-zinc-200 border-t pt-2 dark:border-zinc-800">
            <Button variant="outline" size="sm" className="w-full">
              Sign In
            </Button>
            <Button size="sm" className="w-full bg-blue-600 text-white hover:bg-blue-700">
              Create Resume
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
