/**
 * @title "Floating Pill Header"
 * @description "Modern floating dual-pill navigation header with responsive mobile collapse menu and CTA button."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <header className="sticky top-4 z-40 w-full px-2 sm:px-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Pill */}
          <div className="flex h-16 w-full items-center justify-between gap-4 rounded-full bg-card px-5 text-card-foreground backdrop-blur-md md:w-auto">
            <Link
              href="/"
              className="flex items-center gap-2 font-medium text-base text-foreground">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground text-xs">
                U
              </span>
              <span>UnseenUI</span>
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="size-8 text-muted-foreground hover:text-foreground md:hidden"
              aria-label="Toggle navigation menu">
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>

          {/* Nav Items Pill */}
          <div className="hidden h-16 items-center gap-6 rounded-full bg-card px-6 text-card-foreground backdrop-blur-md md:flex">
            <nav className="flex items-center gap-5 font-medium text-muted-foreground text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="transition-colors hover:text-foreground">
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="h-4 w-px bg-border" />

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="size-8 rounded-full text-muted-foreground hover:text-foreground"
                aria-label="Toggle theme">
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </Button>

              <Button size="lg" className="rounded-full px-4">
                Explore
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="mt-2 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-lg md:hidden">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-1 font-medium text-foreground text-sm hover:text-primary">
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="h-8 gap-2 px-2 text-muted-foreground hover:text-foreground">
                  {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                  <span className="text-xs">{dark ? "Light Mode" : "Dark Mode"}</span>
                </Button>
                <Button size="sm" className="w-full rounded-xl px-4 sm:w-auto">
                  Explore Components
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
