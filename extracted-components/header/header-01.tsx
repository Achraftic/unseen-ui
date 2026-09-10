"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "../ui/button";

export default function Header01() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [dark, setDark] = React.useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  const navItems = [
    { name: "Resumes", href: "#" },
    { name: "Templates", href: "#" },
    { name: "Features", href: "#" },
    { name: "Pricing", href: "#" },
  ];

  return (
    <header className="sticky top-4 z-40 w-full px-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Pill */}
          <div className="flex h-14 items-center justify-between gap-4 rounded-full border border-zinc-200/80 bg-white/85 px-5 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-base text-zinc-900 dark:text-zinc-100">
              <span className="flex size-7 items-center justify-center rounded-lg bg-blue-600 font-bold text-white text-xs shadow-sm">
                R
              </span>
              <span>ResumeBuilder</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="cursor-pointer p-1 text-zinc-500 transition-colors hover:text-zinc-900 md:hidden dark:text-zinc-400 dark:hover:text-zinc-100"
              aria-label="Toggle navigation menu">
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {/* Nav Items Pill */}
          <div className="hidden h-14 items-center gap-6 rounded-full border border-zinc-200/80 bg-white/85 px-6 shadow-sm backdrop-blur-md md:flex dark:border-zinc-800 dark:bg-zinc-900/85">
            <nav className="flex items-center gap-6 font-medium text-sm text-zinc-600 dark:text-zinc-300">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="transition-colors hover:text-blue-600 dark:hover:text-blue-400">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Action / Theme Pill */}
          <div className="hidden h-14 items-center gap-3 rounded-full border border-zinc-200/80 bg-white/85 px-4 shadow-sm backdrop-blur-md md:flex dark:border-zinc-800 dark:bg-zinc-900/85">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              aria-label="Toggle theme">
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            <Button
              size="sm"
              className="rounded-full bg-blue-600 px-4 text-white shadow-sm hover:bg-blue-700">
              Get Started
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="mt-2 flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl md:hidden dark:border-zinc-800 dark:bg-zinc-900">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2 font-medium text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="mt-2 flex items-center justify-between border-zinc-200 border-t pt-3 dark:border-zinc-800">
              <span className="text-xs text-zinc-500">Appearance</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                <span>{dark ? "Light" : "Dark"}</span>
              </button>
            </div>
            <Button
              size="sm"
              className="mt-1 w-full bg-blue-600 text-white shadow-sm hover:bg-blue-700">
              Get Started
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
