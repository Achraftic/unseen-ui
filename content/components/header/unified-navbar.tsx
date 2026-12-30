/**
 * @title "Unified Navbar"
 * @description "Full-width seamless navigation bar with center links, search shortcut, and action buttons."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UnifiedNavbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const links = [
    { label: "Components", href: "#" },
    { label: "Blocks", href: "#" },
    { label: "Templates", href: "#" },
    { label: "Showcase", href: "#" },
  ];

  return (
    <header className="bg-background/80 sticky top-0 z-40 w-full backdrop-blur-md">
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-foreground flex items-center gap-2 text-lg font-medium">
            <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg text-xs font-medium">
              U
            </span>
            <span>UnseenUI</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative flex items-center">
            <Search className="text-muted-foreground absolute left-3 size-4" />
            <input
              type="text"
              placeholder="Search components..."
              className="border-border bg-muted/50 text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring h-9 w-56 rounded-full border pr-4 pl-9 text-xs focus:ring-1 focus:outline-none"
            />
          </div>

          <Button variant="outline" size="sm">
            Sign In
          </Button>
          <Button size="sm">Explore Library</Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="text-muted-foreground hover:text-foreground size-8 md:hidden"
          aria-label="Toggle navigation">
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {isOpen && (
        <div className="bg-background p-4 shadow-lg md:hidden">
          <div className="relative mb-3 flex items-center">
            <Search className="text-muted-foreground absolute left-3 size-4" />
            <input
              type="text"
              placeholder="Search components..."
              className="border-border bg-muted/50 text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring h-9 w-full rounded-full border pr-4 pl-9 text-xs focus:ring-1 focus:outline-none"
            />
          </div>
          <nav className="flex flex-col space-y-3">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-medium">
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-3">
              <Button variant="outline" className="w-full">
                Sign In
              </Button>
              <Button className="w-full">Explore Library</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
