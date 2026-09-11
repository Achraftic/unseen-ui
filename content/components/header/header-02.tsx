/**
 * @title "Unified Navbar"
 * @description "Full-width seamless navigation bar with center links, search shortcut, and action buttons."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header02() {
  const [isOpen, setIsOpen] = React.useState(false);

  const links = [
    { label: "Components", href: "#" },
    { label: "Blocks", href: "#" },
    { label: "Templates", href: "#" },
    { label: "Showcase", href: "#" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-border border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-medium text-foreground text-lg">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground text-xs">
              S
            </span>
            <span>ShadowUI</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-medium text-muted-foreground text-sm transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative flex items-center">
            <Search className="absolute left-3 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search components..."
              className="h-9 w-56 rounded-full border border-border bg-muted/50 pr-4 pl-9 text-foreground text-xs placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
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
          className="size-8 text-muted-foreground hover:text-foreground md:hidden"
          aria-label="Toggle navigation">
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {isOpen && (
        <div className="border-border border-t bg-background p-4 shadow-lg md:hidden">
          <div className="relative mb-3 flex items-center">
            <Search className="absolute left-3 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search components..."
              className="h-9 w-full rounded-full border border-border bg-muted/50 pr-4 pl-9 text-foreground text-xs placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <nav className="flex flex-col space-y-3">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-medium text-muted-foreground text-sm hover:text-foreground">
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 border-border border-t pt-3">
              <Button variant="outline" className="w-full">
                Sign In
              </Button>
              <Button className="w-full">Get Started</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
