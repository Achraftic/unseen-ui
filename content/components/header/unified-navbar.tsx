/**
 * @title "Unified Navbar"
 * @description "Full-width navigation bar with active links, working Cmd+K search shortcut, quiet sign in, and animated mobile drawer."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Components", href: "#components" },
  { label: "Blocks", href: "#blocks" },
  { label: "Templates", href: "#templates" },
  { label: "Docs", href: "#docs" },
] as const;

function BrandMark() {
  return (
    <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-lg">
      <svg viewBox="0 0 100.21 108.89" fill="currentColor" aria-hidden="true" className="size-3.5">
        <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
        <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
        <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
      </svg>
    </span>
  );
}

export default function UnifiedNavbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState<string>("Components");
  const [query, setQuery] = React.useState("");
  const desktopSearchRef = React.useRef<HTMLInputElement>(null);
  const mobileSearchRef = React.useRef<HTMLInputElement>(null);
  const headerRef = React.useRef<HTMLElement>(null);
  const menuId = React.useId();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (window.matchMedia("(min-width: 768px)").matches) {
          desktopSearchRef.current?.focus();
        } else {
          setIsOpen(true);
          requestAnimationFrame(() => mobileSearchRef.current?.focus());
        }
        return;
      }

      if (event.key === "Escape") {
        if (isOpen) {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      if (query) {
        setQuery("");
      } else {
        event.currentTarget.blur();
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className="bg-background/90 sticky top-0 z-40 w-full py-0 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            href="/"
            className="text-foreground focus-visible:ring-ring/60 flex shrink-0 items-center gap-2.5 rounded-lg text-base font-medium tracking-tight outline-none focus-visible:ring-1">
            <BrandMark />
            <span>UnseenUI</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActiveLink(link.label)}
                  className={cn(
                    "focus-visible:ring-ring/60 inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none focus-visible:ring-1 motion-reduce:transition-none",
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
                  )}>
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <div className="relative flex items-center">
            <Search
              aria-hidden="true"
              strokeWidth={1.75}
              className="text-muted-foreground pointer-events-none absolute left-3 size-4"
            />
            <input
              ref={desktopSearchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search"
              aria-label="Search components"
              className="bg-muted/80 text-foreground placeholder:text-muted-foreground focus:bg-muted focus:ring-ring/60 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted h-9 w-56 rounded-lg pr-12 pl-9 text-sm transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none focus:ring-1 motion-reduce:transition-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => {
                  setQuery("");
                  desktopSearchRef.current?.focus();
                }}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground absolute right-1.5 size-6 rounded-md transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none">
                <X aria-hidden="true" strokeWidth={1.75} className="size-3.5" />
              </Button>
            ) : (
              <kbd className="bg-background text-muted-foreground pointer-events-none absolute right-2 inline-flex h-5 items-center rounded-sm px-1.5 font-mono text-[11px] leading-none font-normal">
                ⌘K
              </kbd>
            )}
          </div>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground h-9 rounded-lg px-3 text-sm font-medium shadow-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
            <Link href="#sign-in">Sign in</Link>
          </Button>

          <Button
            asChild
            size="sm"
            className="h-9 rounded-lg px-4 text-sm font-medium shadow-none transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
            <Link href="#components">Explore blocks</Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground size-9 rounded-lg shadow-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] motion-reduce:transition-none md:hidden">
          {isOpen ? (
            <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
          ) : (
            <Menu aria-hidden="true" strokeWidth={1.75} className="size-4" />
          )}
        </Button>

        <div
          id={menuId}
          inert={!isOpen}
          className={cn(
            "bg-card text-card-foreground absolute inset-x-4 top-full z-50 origin-top rounded-2xl p-4 shadow-none transition-[opacity,transform,visibility] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-[opacity,visibility] sm:inset-x-6 md:hidden",
            isOpen
              ? "visible translate-y-1 scale-100 opacity-100 duration-200"
              : "pointer-events-none invisible -translate-y-1.5 scale-[0.98] opacity-0 duration-150",
          )}>
          <div className="relative mb-3 flex items-center">
            <Search
              aria-hidden="true"
              strokeWidth={1.75}
              className="text-muted-foreground pointer-events-none absolute left-3 size-4"
            />
            <input
              ref={mobileSearchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search"
              aria-label="Search components"
              className="bg-muted text-foreground placeholder:text-muted-foreground focus:ring-ring/60 h-10 w-full rounded-lg pr-9 pl-9 text-sm outline-none focus:ring-1 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => {
                  setQuery("");
                  mobileSearchRef.current?.focus();
                }}
                aria-label="Clear search"
                className="text-muted-foreground absolute right-2 size-6 rounded-md">
                <X aria-hidden="true" strokeWidth={1.75} className="size-3.5" />
              </Button>
            )}
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    setActiveLink(link.label);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground active:bg-muted/70 active:text-foreground",
                  )}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2">
            <Button
              asChild
              size="default"
              className="h-10 w-full rounded-lg text-sm font-medium shadow-none transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none">
              <Link href="#components" onClick={() => setIsOpen(false)}>
                Explore blocks
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="default"
              className="text-muted-foreground h-10 w-full rounded-lg text-sm font-medium shadow-none">
              <Link href="#sign-in" onClick={() => setIsOpen(false)}>
                Sign in
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
