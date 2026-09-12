/**
 * @title "Floating Dual-Capsule Header"
 * @description "Modern floating dual-capsule navigation header with rounded pill pods, responsive mobile drawer, and CTA."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Features", href: "#features" },
  { name: "Solutions", href: "#solutions" },
  { name: "Hardware", href: "#hardware" },
  { name: "Pricing", href: "#pricing" },
];

export default function Header03() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-4 z-50 w-full max-w-5xl px-4 py-2">
      <nav className="relative mx-auto flex flex-col">
        {/* Dual Capsule Top Row */}
        <div className="flex items-center justify-between gap-3">
          {/* Left Capsule: Logo & Core Brand */}
          <div className="inset-shadow-foreground/3 inset-shadow-sm flex h-14 items-center justify-between rounded-full bg-card/80 px-4 backdrop-blur-md max-sm:w-full sm:h-16 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#8347E9] text-white shadow-xs">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="size-5">
                  <path d="M4 7V4h16v3" />
                  <rect x="4" y="9" width="16" height="11" rx="2" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="16" x2="12" y2="16" />
                </svg>
              </div>
              <span className="font-medium text-foreground text-sm tracking-tight sm:text-base">
                ApexPOS
              </span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen(!menuOpen)}
              className="size-9 rounded-full sm:hidden"
              aria-label="Toggle Navigation Menu">
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>

          {/* Right Capsule: Desktop Links, CTA & Theme Toggle */}
          <div className="inset-shadow-foreground/5 inset-shadow-sm hidden h-14 items-center gap-1.5 rounded-full border border-border/70 bg-card/80 px-3 shadow-sm backdrop-blur-md sm:flex sm:h-16 sm:gap-3 sm:px-4">
            <div className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 font-medium text-muted-foreground text-xs transition-colors hover:bg-muted hover:text-foreground sm:text-sm">
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Aurora Primary CTA Button */}
            <Button
              asChild
              className="relative inset-shadow-sm inset-shadow-white/40 h-10 overflow-hidden rounded-full border-0 bg-[#8347E9] px-5 font-medium text-white text-xs shadow-[#8347E9]/40 shadow-md ring-1 ring-[#8347E9] transition-all hover:bg-[#7335DB] sm:text-sm">
              <Link href="#demo">
                <span className="pointer-events-none absolute bottom-0 h-2 w-full rotate-8 bg-white/80 blur-xs" />

                <span>Try Demo</span>
              </Link>
            </Button>

            {/* Quick Theme Toggle */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="size-9 rounded-full text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme">
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Expandable Drawer */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 sm:hidden",
            menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0",
          )}>
          <div className="mt-2 rounded-3xl border border-border/80 bg-card/95 p-5 shadow-lg backdrop-blur-md">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2 font-medium text-foreground/90 text-sm transition-colors hover:bg-muted">
                  {item.name}
                </Link>
              ))}
              <div className="mt-2 flex items-center justify-between border-border/60 border-t pt-3">
                <Button
                  asChild
                  className="relative inset-shadow-sm inset-shadow-white/40 h-10 w-full overflow-hidden rounded-full border-0 bg-[#8347E9] font-medium text-white shadow-md ring-1 ring-[#8347E9] hover:bg-[#7335DB]">
                  <Link href="#demo" onClick={() => setMenuOpen(false)}>
                    <span className="pointer-events-none absolute bottom-0 h-2 w-full rotate-8 bg-white/80 blur-xs" />
                    <span>Try Demo</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
