/**
 * @title "Floating Pill Header"
 * @description "Modern floating dual-pill navigation header with responsive mobile collapse menu and CTA button."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Header01() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [dark, setDark] = React.useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  const navItems = [
    { name: "Products", href: "#" },
    { name: "Solutions", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Changelog", href: "#" },
  ];

  return (
    <header className="sticky top-4 z-40 w-full px-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Pill */}
          <div className="flex h-14 items-center justify-between gap-4 rounded-full border border-border bg-card/80 px-5 backdrop-blur-md">
            <Link href="/" className="flex items-center gap-2 font-medium text-base text-foreground">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-medium text-primary-foreground">
                S
              </span>
              <span>ShadowUI</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 text-muted-foreground transition-colors hover:text-foreground md:hidden"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {/* Nav Items Pill */}
          <div className="hidden h-14 items-center gap-6 rounded-full border border-border bg-card/80 px-6 backdrop-blur-md md:flex">
            <nav className="flex items-center gap-5 text-sm font-medium text-muted-foreground">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="h-4 w-px bg-border" />

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Toggle theme"
              >
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>

              <Button size="sm" className="rounded-full px-4">
                Get Started
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="mt-2 rounded-2xl border border-border bg-card p-4 md:hidden">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-1 text-sm font-medium text-foreground hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
              <div className="border-t border-border pt-3">
                <Button className="w-full rounded-xl">Get Started</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
