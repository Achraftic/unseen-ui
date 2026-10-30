"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Zap, Terminal, ChevronRight, Search, Blocks } from "lucide-react";
import type { CategorySummary } from "@/lib/registry";
import { cn } from "@/lib/utils";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarInput,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { motion, useReducedMotion } from "motion/react";
import { Logo } from "../brand";
import { siteConfig } from "@/lib/site";
import { DocsThemeSwitcher } from "./docs-theme-switcher";

const ACTIVE_SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 1,
};

export interface DocsSidebarProps {
  readonly categories: CategorySummary[];
  readonly currentPath?: string;
  readonly className?: string;
  readonly onNavigate?: () => void;
}

const GETTING_STARTED_LINKS = [
  { label: "Introduction", href: "/docs", icon: BookOpen },
  { label: "Quick Start", href: "/docs/quick-start", icon: Zap },
  { label: "MCP Server", href: "/docs/mcp", icon: Terminal },
];

function formatBlockName(name: string): string {
  return name
    .split("-")
    .map((word) =>
      word.length <= 2 ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
}

export function DocsSidebar({
  categories,
  currentPath,
  className = "",
  onNavigate,
}: DocsSidebarProps) {
  const pathname = usePathname();
  const activePath = currentPath ?? pathname;
  const shouldReduceMotion = useReducedMotion();

  // Filter out dotmates from the doc sidebar
  const availableCategories = useMemo(() => {
    return categories.filter((cat) => cat.name.toLowerCase() !== "dotmates");
  }, [categories]);

  const [searchQuery, setSearchQuery] = useState("");
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
    // Default open the category that contains the active path
    const initial: Record<string, boolean> = {};
    for (const cat of availableCategories) {
      if (activePath === `/${cat.name}` || activePath.startsWith(`/${cat.name}/`)) {
        initial[cat.name] = true;
      }
    }
    return initial;
  });

  // Keep active category open whenever path changes
  useEffect(() => {
    for (const cat of availableCategories) {
      if (activePath === `/${cat.name}` || activePath.startsWith(`/${cat.name}/`)) {
        setOpenCategories((prev) => (prev[cat.name] ? prev : { ...prev, [cat.name]: true }));
      }
    }
  }, [activePath, availableCategories]);

  const toggleCategory = (catName: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [catName]: !prev[catName],
    }));
  };

  const query = searchQuery.trim().toLowerCase();

  // Filtered Getting Started links
  const filteredDocLinks = useMemo(() => {
    if (!query) return GETTING_STARTED_LINKS;
    return GETTING_STARTED_LINKS.filter((item) => item.label.toLowerCase().includes(query));
  }, [query]);

  // Filtered Categories & Blocks
  const filteredCategories = useMemo(() => {
    if (!query) return availableCategories;
    return availableCategories
      .map((cat) => {
        const matchesCategory =
          cat.title.toLowerCase().includes(query) || cat.name.toLowerCase().includes(query);
        const matchingBlocks = cat.blocks.filter(
          (block) =>
            block.toLowerCase().includes(query) ||
            formatBlockName(block).toLowerCase().includes(query),
        );
        if (matchesCategory || matchingBlocks.length > 0) {
          return {
            ...cat,
            // If the category itself matched, show all its blocks; otherwise show matching blocks
            blocks: matchesCategory ? cat.blocks : matchingBlocks,
          };
        }
        return null;
      })
      .filter((cat): cat is CategorySummary => Boolean(cat));
  }, [availableCategories, query]);

  const totalBlocks = useMemo(() => {
    return availableCategories.reduce((acc, cat) => acc + cat.count, 0);
  }, [availableCategories]);

  // Single floating indicator state (tracks offsetTop, offsetLeft, width, and height of active or hovered item)
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [indicatorRect, setIndicatorRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());

  const registerItemRef = useCallback((href: string, el: HTMLElement | null) => {
    if (el) {
      itemRefs.current.set(href, el);
    } else {
      itemRefs.current.delete(href);
    }
  }, []);

  // Update floating indicator bounds whenever active path, hovered path, or collapsible state changes
  useEffect(() => {
    const updateIndicator = () => {
      const container = containerRef.current;
      const targetPath = hoveredPath ?? activePath;
      const targetEl = itemRefs.current.get(targetPath);

      if (container && targetEl) {
        const containerRect = container.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        setIndicatorRect({
          top: targetRect.top - containerRect.top + container.scrollTop,
          left: targetRect.left - containerRect.left,
          width: targetRect.width,
          height: targetRect.height,
        });
      } else {
        setIndicatorRect(null);
      }
    };

    updateIndicator();
    const frameId = requestAnimationFrame(updateIndicator);
    const timeoutId = setTimeout(updateIndicator, 150);

    window.addEventListener("resize", updateIndicator);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activePath, hoveredPath, openCategories, filteredCategories, filteredDocLinks]);

  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-full  flex-col gap-4 pt-4 py-2 text-sidebar-foreground",
        className,
      )}>
      {/* Quick Search & Filter */}
      <div className="flex justify-between">

       <Link
        href="/"
        className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
        <Logo className="size-5 text-foreground" aria-hidden="true" />
        <span>{siteConfig.name}</span>
      </Link>
         <DocsThemeSwitcher />
          </div>
      <div className="relative shrink-0">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-3.5 -translate-y-1/2 text-muted-foreground"
        />
        <SidebarInput
          type="search"
          placeholder="Filter docs & blocks..."
          aria-label="Filter documentation and component blocks"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="rounded-sm border-border bg-card pl-8 text-xs transition-colors ease-in-out focus:border-foreground/60! focus:ring-0!"
        />
      </div>

      <SidebarContent
        ref={containerRef}
        onMouseLeave={() => setHoveredPath(null)}
        className="no-scrollbar relative min-h-0 flex-1 space-y-0 overflow-y-auto overflow-x-hidden px-1 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* Single Floating Indicator that moves from place to place across the entire sidebar on click and hover */}
        {indicatorRect && (
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              top: indicatorRect.top,
              left: indicatorRect.left,
              width: indicatorRect.width,
              height: indicatorRect.height,
              opacity: 1,
            }}
            transition={shouldReduceMotion ? { duration: 0 } : ACTIVE_SPRING_TRANSITION}
            className="pointer-events-none absolute z-0 rounded-sm bg-sidebar-accent"
          />
        )}

        {/* Section 1: Documentation */}
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="flex items-center gap-1.5 p-0 font-medium text-[11px] text-foreground uppercase tracking-wider">
            <BookOpen className="size-3.5 shrink-0" />
            Documentation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {filteredDocLinks.map((item) => {
                const isActive = activePath === item.href;
                const isHovered = hoveredPath === item.href;
                const isHighlighted = isHovered || (isActive && !hoveredPath);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      size="sm"
                      className="relative rounded-sm px-2.5 py-1.5 font-normal transition-colors hover:bg-transparent">
                      <Link
                        ref={(el) => registerItemRef(item.href, el)}
                        href={item.href}
                        onClick={onNavigate}
                        onMouseEnter={() => setHoveredPath(item.href)}
                        className={cn(
                          "relative flex w-full items-center px-2 py-1 transition-colors",
                          isHighlighted
                            ? "font-medium text-sidebar-accent-foreground"
                            : "text-muted-foreground hover:text-sidebar-foreground",
                        )}>
                        <span className="relative z-10">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Section 2: Component Blocks */}
        <SidebarGroup className="p-0">
          <div className="flex items-center justify-between px-2">
            <SidebarGroupLabel className="flex items-center gap-1.5 p-0 font-medium text-[11px] text-foreground uppercase tracking-wider">
              <Blocks className="size-3.5 shrink-0" />
              Components
            </SidebarGroupLabel>
            <span className="rounded-sm bg-sidebar-accent/80 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              {totalBlocks}
            </span>
          </div>

          <SidebarGroupContent className="mt-1">
            <SidebarMenu className="gap-0.5">
              {filteredCategories.length === 0 ? (
                <div className="px-2 py-4 text-center text-muted-foreground text-xs">
                  No matching blocks found
                </div>
              ) : (
                filteredCategories.map((cat) => {
                  const isCurrentCategory =
                    activePath === `/${cat.name}` || activePath.startsWith(`/${cat.name}/`);
                  const isOpen = query.length > 0 || openCategories[cat.name];

                  return (
                    <SidebarMenuItem key={cat.name}>
                      <Collapsible
                        open={isOpen}
                        onOpenChange={() => toggleCategory(cat.name)}
                        className="group/collapsible w-full">
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            size="sm"
                            className={cn(
                              "flex cursor-pointer w-full items-center justify-between rounded-sm px-2.5 py-1.5 font-normal text-xs transition-colors",
                              isCurrentCategory
                                ? "font-medium text-sidebar-foreground"
                                : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                            )}>
                            <div className="flex items-center gap-2 truncate px-1">
                              <span className="truncate">{cat.title}</span>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <span className="text-[10px] text-muted-foreground/70">
                                {cat.count}
                              </span>
                              <ChevronRight
                                aria-hidden="true"
                                className="size-3 text-muted-foreground/60 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                              />
                            </div>
                          </SidebarMenuButton>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <SidebarMenuSub className="my-0.5 border-sidebar-border/70 py-0.5">
                            {/* Individual Blocks */}
                            {cat.blocks.map((blockName) => {
                              const blockHref = `/${cat.name}/${blockName}`;
                              const isBlockActive = activePath === blockHref;
                              const isBlockHovered = hoveredPath === blockHref;
                              const isHighlighted =
                                isBlockHovered || (isBlockActive && !hoveredPath);

                              return (
                                <SidebarMenuSubItem key={blockName}>
                                  <SidebarMenuSubButton
                                    asChild
                                    size="sm"
                                    className="truncate p-0 text-xs transition-colors hover:bg-transparent">
                                    <Link
                                      ref={(el) => registerItemRef(blockHref, el)}
                                      href={blockHref}
                                      onClick={onNavigate}
                                      onMouseEnter={() => setHoveredPath(blockHref)}
                                      title={formatBlockName(blockName)}
                                      className={cn(
                                        "relative flex h-full w-full items-center truncate rounded-sm px-2 py-1 transition-colors",
                                        isHighlighted
                                          ? "font-medium text-sidebar-accent-foreground"
                                          : "text-muted-foreground/80 hover:text-sidebar-foreground",
                                      )}>
                                      <span className="relative z-10 truncate">
                                        {formatBlockName(blockName)}
                                      </span>
                                    </Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              );
                            })}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    </SidebarMenuItem>
                  );
                })
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </div>
  );
}

export default DocsSidebar;
