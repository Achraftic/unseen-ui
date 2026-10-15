"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Zap, Layers, Terminal, ChevronRight, Search, Blocks } from "lucide-react";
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

export interface DocsSidebarProps {
  readonly categories: CategorySummary[];
  readonly currentPath?: string;
  readonly className?: string;
  readonly onNavigate?: () => void;
}

const GETTING_STARTED_LINKS = [
  { label: "Introduction", href: "/docs", icon: BookOpen },
  { label: "Quick Start", href: "/docs/quick-start", icon: Zap },
  { label: "Architecture", href: "/docs/components", icon: Layers },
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

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-4 px-4 py-4 text-sidebar-foreground sm:px-6",
        className,
      )}>
      {/* Quick Search & Filter */}
      <div className="relative">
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
          className="h-8 rounded-sm border-sidebar-border bg-sidebar-accent/40 pl-8 text-xs"
        />
      </div>

      <SidebarContent className="no-scrollbar space-y-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                const _Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      size="sm"
                      className={cn(
                        "rounded-sm! px-2.5 py-1.5 font-normal transition-colors",
                        isActive
                          ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                          : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                      )}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className="flex items-center px-2">
                        {/* <Icon className="size-3.5 shrink-0 opacity-70" /> */}
                        <span>{item.label}</span>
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
                  const isOpen = query.length > 0 || openCategories[cat.name] || isCurrentCategory;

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
                              "flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 font-normal text-xs transition-colors",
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
                            {/* View All category link */}
                            <SidebarMenuSubItem>
                              <SidebarMenuSubButton
                                asChild
                                size="sm"
                                isActive={activePath === `/${cat.name}`}
                                className={cn(
                                  "text-xs transition-colors",
                                  activePath === `/${cat.name}`
                                    ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                                    : "text-muted-foreground/80 hover:text-sidebar-foreground",
                                )}>
                                <Link href={`/${cat.name}`} onClick={onNavigate}>
                                  Overview
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>

                            {/* Individual Blocks */}
                            {cat.blocks.map((blockName) => {
                              const blockHref = `/${cat.name}/${blockName}`;
                              const isBlockActive = activePath === blockHref;

                              return (
                                <SidebarMenuSubItem key={blockName}>
                                  <SidebarMenuSubButton
                                    asChild
                                    size="sm"
                                    isActive={isBlockActive}
                                    className={cn(
                                      "truncate text-xs transition-colors",
                                      isBlockActive
                                        ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                                        : "text-muted-foreground/80 hover:text-sidebar-foreground",
                                    )}>
                                    <Link
                                      href={blockHref}
                                      onClick={onNavigate}
                                      title={formatBlockName(blockName)}
                                      className="truncate">
                                      {formatBlockName(blockName)}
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
