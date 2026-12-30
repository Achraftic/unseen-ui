/**
 * @title "Floating Pill Header"
 * @description "Dual-capsule floating header with concentric pill geometry, sliding active indicator, synced theme toggle, and animated mobile sheet."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Components", href: "#components" },
  { name: "Templates", href: "#templates" },
  { name: "Docs", href: "#docs" },
  { name: "Changelog", href: "#changelog" },
] as const;

const INDICATOR_TRANSITION = {
  duration: 0.22,
  ease: [0.23, 1, 0.32, 1] as const,
};

function BrandMark() {
  return (
    <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full">
      <svg viewBox="0 0 100.21 108.89" fill="currentColor" aria-hidden="true" className="size-3.5">
        <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
        <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
        <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
      </svg>
    </span>
  );
}

export default function FloatingPillHeader() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState<string>("Components");
  const [mounted, setMounted] = React.useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const headerRef = React.useRef<HTMLElement>(null);
  const menuId = React.useId();
  const navGroupId = React.useId();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const isDark = mounted && resolvedTheme === "dark";
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <header ref={headerRef} className="sticky top-4 z-40 w-full px-4 py-0 sm:px-6">
      <div className="relative mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Capsule */}
          <div className="bg-card/85 text-card-foreground flex h-12 w-full items-center justify-between gap-3 rounded-full py-1.5 pr-1.5 pl-2.5 backdrop-blur-md md:w-auto md:pr-5">
            <Link
              href="/"
              className="text-foreground focus-visible:ring-ring/60 flex items-center gap-2.5 rounded-full text-sm font-medium tracking-tight outline-none focus-visible:ring-1">
              <BrandMark />
              <span>UnseenUI</span>
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls={menuId}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground size-9 rounded-full shadow-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none md:hidden">
              {isOpen ? (
                <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
              ) : (
                <Menu aria-hidden="true" strokeWidth={1.75} className="size-4" />
              )}
            </Button>
          </div>

          {/* Navigation Capsule */}
          <div className="bg-card/85 text-card-foreground hidden h-12 items-center gap-3 rounded-full p-1.5 backdrop-blur-md md:flex">
            <LayoutGroup id={navGroupId}>
              <nav aria-label="Primary" className="flex items-center gap-1 pl-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeItem === item.name;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setActiveItem(item.name)}
                      className={cn(
                        "focus-visible:ring-ring/60 relative inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none focus-visible:ring-1 motion-reduce:transition-none",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
                      )}>
                      {isActive && (
                        <motion.span
                          layoutId="floating-pill-active-nav"
                          aria-hidden="true"
                          transition={prefersReducedMotion ? { duration: 0 } : INDICATOR_TRANSITION}
                          className="bg-muted absolute inset-0 rounded-full"
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </LayoutGroup>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground size-9 rounded-full shadow-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none">
                {mounted ? (
                  isDark ? (
                    <Sun aria-hidden="true" strokeWidth={1.75} className="size-4" />
                  ) : (
                    <Moon aria-hidden="true" strokeWidth={1.75} className="size-4" />
                  )
                ) : (
                  <Moon aria-hidden="true" strokeWidth={1.75} className="size-4 opacity-0" />
                )}
              </Button>

              <Button
                asChild
                size="sm"
                className="h-9 rounded-full px-4 text-sm font-medium shadow-none transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
                <Link href="#components">Explore</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Floating Sheet */}
        <div
          id={menuId}
          inert={!isOpen}
          className={cn(
            "bg-card/95 text-card-foreground absolute inset-x-0 top-full z-50 mt-2 origin-top rounded-3xl p-3 shadow-none backdrop-blur-md transition-[opacity,transform,visibility] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none motion-reduce:transition-[opacity,visibility] md:hidden",
            isOpen
              ? "visible translate-y-0 scale-100 opacity-100 duration-200"
              : "pointer-events-none invisible -translate-y-1.5 scale-[0.98] opacity-0 duration-150",
          )}>
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.name;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    setActiveItem(item.name);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex h-10 items-center rounded-xl px-3 text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground active:bg-muted/70 active:text-foreground",
                  )}>
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="text-muted-foreground h-10 gap-2 rounded-full px-3 text-sm font-medium shadow-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
              {isDark ? (
                <Sun aria-hidden="true" strokeWidth={1.75} className="size-4" />
              ) : (
                <Moon aria-hidden="true" strokeWidth={1.75} className="size-4" />
              )}
              <span>{isDark ? "Light mode" : "Dark mode"}</span>
            </Button>

            <Button
              asChild
              size="sm"
              className="h-10 rounded-full px-5 text-sm font-medium shadow-none transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
              <Link href="#components" onClick={() => setIsOpen(false)}>
                Explore blocks
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
