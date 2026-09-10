/**
 * @title "Filter Bar with Badges"
 * @description "Interactive category pill filter bar with count badge counters and search integration."
 */
"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  label: string;
  count: number;
}

const CATEGORIES: Category[] = [
  { id: "all", label: "All Items", count: 48 },
  { id: "resumes", label: "Resumes", count: 24 },
  { id: "letters", label: "Cover Letters", count: 12 },
  { id: "templates", label: "Templates", count: 8 },
  { id: "archived", label: "Archived", count: 4 },
];

export default function ButtonFilter01() {
  const [activeCategory, setActiveCategory] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredCategories = CATEGORIES.filter((cat) =>
    cat.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="w-full max-w-4xl space-y-4 p-4 sm:p-6">
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between text-muted-foreground text-xs">
        <span>
          Showing{" "}
          <strong className="font-medium text-foreground">
            {CATEGORIES.find((c) => c.id === activeCategory)?.count || 0}
          </strong>{" "}
          results
        </span>
        {searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSearchQuery("")}
            className="h-7 text-muted-foreground text-xs hover:text-foreground">
            Clear search
          </Button>
        )}
      </div>

      {/* Filter Buttons & Search Input */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {filteredCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <Button
                key={cat.id}
                size="sm"
                variant={isActive ? "default" : "outline"}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "gap-2 font-medium transition-all duration-150",
                  isActive
                    ? "shadow-xs ring-1 ring-primary/40"
                    : "text-muted-foreground hover:text-foreground",
                )}>
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[10px] leading-none",
                    isActive
                      ? "bg-primary-foreground/20 font-medium text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  )}>
                  {cat.count}
                </span>
              </Button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-8 pr-3 pl-8 text-xs"
          />
        </div>
      </div>
    </div>
  );
}
