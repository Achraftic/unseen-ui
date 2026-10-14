"use client";

import Link from "next/link";
import type { CategorySummary } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface DocsSidebarProps {
  readonly currentPath: string;
  readonly categories: CategorySummary[];
  readonly className?: string;
}

const GETTING_STARTED_LINKS = [
  { label: "Introduction", href: "/docs" },
  { label: "Quick Start", href: "/docs/quick-start" },
  { label: "Architecture", href: "/docs/components" },
  { label: "MCP Server", href: "/docs/mcp" },
];

export function DocsSidebar({ currentPath, categories, className = "" }: DocsSidebarProps) {
  return (
    <div className={cn("sticky top-20 space-y-6", className)}>
      {/* Section 1: Getting Started */}
      <div>
        <h4 className="mb-2 font-medium text-foreground text-xs uppercase tracking-wider">
          Getting Started
        </h4>
        <nav className="space-y-1 text-sm">
          {GETTING_STARTED_LINKS.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-lg px-3 py-1.5 transition-colors",
                  isActive
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Section 2: Registry Categories */}
      <div>
        <h4 className="mb-2 font-medium text-foreground text-xs uppercase tracking-wider">
          Registry Categories
        </h4>
        <nav className="max-h-[360px] space-y-1 overflow-y-auto pr-2 text-sm">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/${cat.name}`}
              className="flex items-center justify-between rounded-lg px-3 py-1.5 text-muted-foreground capitalize transition-colors hover:text-foreground">
              <span>{cat.title}</span>
              <span className="text-muted-foreground/60 text-xs">{cat.count}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default DocsSidebar;
