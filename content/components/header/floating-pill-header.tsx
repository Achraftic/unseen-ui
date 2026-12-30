/**
 * @title "Floating Pill Header"
 * @description "Modern floating dual-pill navigation header with responsive mobile collapse menu and CTA button."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingPillHeader() {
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
    <header className="sticky top-4 z-60 w-full px-2 sm:px-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Pill */}
          <div className="bg-card text-card-foreground flex h-16 w-full items-center justify-between gap-4 rounded-full px-5 backdrop-blur-md md:w-auto">
            <Link
              href="/"
              className="text-foreground flex items-center gap-2 text-base font-medium">
              <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg text-xs font-medium">
                U
              </span>
              <span>UnseenUI</span>
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground size-8 md:hidden"
              aria-label="Toggle navigation menu">
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>

          {/* Nav Items Pill */}
          <div className="bg-card text-card-foreground hidden h-16 items-center gap-6 rounded-full px-6 backdrop-blur-md md:flex">
            <nav className="text-muted-foreground flex items-center gap-5 text-sm font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-foreground transition-colors">
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="bg-border h-4 w-px" />

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="text-muted-foreground hover:text-foreground size-8 rounded-full"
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
          <div className="border-border bg-card text-card-foreground mt-2 rounded-2xl border p-4 shadow-lg md:hidden">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-foreground hover:text-primary px-2 py-1 text-sm font-medium">
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="text-muted-foreground hover:text-foreground h-8 gap-2 px-2">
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
