/**
 * @title "Multi-Select Tag Input"
 * @description "Searchable multi-select input with tag chips, popover picker, remove buttons, and overflow counters."
 */
"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface OptionItem {
  id: string;
  name: string;
  category: string;
}

const AVAILABLE_OPTIONS: OptionItem[] = [
  { id: "react", name: "React 19", category: "Frontend" },
  { id: "nextjs", name: "Next.js 16", category: "Framework" },
  { id: "typescript", name: "TypeScript", category: "Language" },
  { id: "tailwind", name: "Tailwind CSS v4", category: "Styling" },
  { id: "shadcn", name: "shadcn/ui", category: "UI Library" },
  { id: "nodejs", name: "Node.js", category: "Backend" },
  { id: "postgres", name: "PostgreSQL", category: "Database" },
  { id: "graphql", name: "GraphQL", category: "API" },
  { id: "docker", name: "Docker", category: "DevOps" },
  { id: "redis", name: "Redis", category: "Cache" },
];

export default function MultiSelect01() {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([
    "nextjs",
    "typescript",
    "tailwind",
  ]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const removeTag = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds([]);
  };

  const filteredOptions = AVAILABLE_OPTIONS.filter(
    (opt) =>
      opt.name.toLowerCase().includes(search.toLowerCase()) ||
      opt.category.toLowerCase().includes(search.toLowerCase()),
  );

  const selectedOptions = AVAILABLE_OPTIONS.filter((opt) => selectedIds.includes(opt.id));

  return (
    <div className="mx-auto w-full max-w-md space-y-2 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex items-center justify-between">
        <span className="font-medium text-foreground text-sm">Select Technologies</span>
        {selectedIds.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="h-auto p-0 font-normal text-muted-foreground text-xs hover:text-foreground">
            Clear all
          </Button>
        )}
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="h-auto min-h-11 w-full justify-between rounded-xl border-border/80 bg-background px-3 py-2 text-left font-normal hover:bg-background">
            <div className="flex flex-wrap items-center gap-1.5 pr-2">
              {selectedOptions.length === 0 ? (
                <span className="text-muted-foreground text-xs">Select tech stack items...</span>
              ) : (
                selectedOptions.slice(0, 3).map((item) => (
                  <Badge
                    key={item.id}
                    variant="secondary"
                    className="gap-1 rounded-md py-0.5 pr-1 pl-2 font-medium text-xs">
                    <span>{item.name}</span>
                    {/* biome-ignore lint/a11y/useSemanticElements: nested interactive element inside popover trigger button */}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => removeTag(item.id, e)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          removeTag(item.id, e as unknown as React.MouseEvent);
                        }
                      }}
                      className="cursor-pointer rounded-xs p-0.5 hover:bg-foreground/10"
                      title={`Remove ${item.name}`}>
                      <X className="size-3" />
                    </span>
                  </Badge>
                ))
              )}

              {selectedOptions.length > 3 && (
                <Badge
                  variant="outline"
                  className="rounded-md border-border/70 py-0.5 text-muted-foreground text-xs">
                  +{selectedOptions.length - 3} more
                </Badge>
              )}
            </div>

            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-80 rounded-xl border-border bg-card p-2 shadow-lg"
          align="start">
          {/* Search Input */}
          <div className="mb-2 flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-2.5 py-1.5">
            <Search className="size-3.5 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technologies..."
              className="w-full bg-transparent text-foreground text-xs placeholder:text-muted-foreground focus:outline-none"
            />
            {search && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setSearch("")}
                className="size-4 text-muted-foreground hover:text-foreground">
                <X className="size-3" />
              </Button>
            )}
          </div>

          {/* Options List */}
          <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
            {filteredOptions.length === 0 ? (
              <div className="py-4 text-center text-muted-foreground text-xs">
                No matching technologies found.
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = selectedIds.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleSelect(opt.id)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors hover:bg-muted/70",
                      isSelected && "bg-muted font-medium text-foreground",
                    )}>
                    <div className="flex items-center gap-2">
                      <span>{opt.name}</span>
                      <span className="rounded-xs bg-muted/80 px-1 py-0.2 text-[10px] text-muted-foreground">
                        {opt.category}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "flex size-4 items-center justify-center rounded-xs border border-border",
                        isSelected ? "border-[#0055FF] bg-[#0055FF] text-white" : "opacity-40",
                      )}>
                      {isSelected && <Check className="size-3 stroke-[2.5]" />}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-2 flex items-center justify-between border-border/50 border-t pt-2 text-[11px] text-muted-foreground">
            <span>{selectedIds.length} selected</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setOpen(false)}
              className="h-6 px-2 text-foreground text-xs">
              Done
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      <p className="text-muted-foreground text-xs">
        Select the core dependencies for your new application template.
      </p>
    </div>
  );
}
