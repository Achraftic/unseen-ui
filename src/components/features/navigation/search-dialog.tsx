"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, Layers, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

export interface SearchDialogProps {
  categories: Array<{ name: string; title: string; count: number }>;
  blocks: Array<{ name: string; title: string; category: string }>;
}

export function SearchDialog({ categories, blocks }: SearchDialogProps) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSelect = React.useCallback(
    (url: string) => {
      setOpen(false);
      router.push(url);
    },
    [router],
  );

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        aria-label="Search blocks and categories"
        className="hidden h-8 gap-2 border-border/80 px-2.5 text-muted-foreground text-xs hover:text-foreground sm:flex">
        <Search className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Search blocks...</span>
        <span className="sm:hidden">Search</span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-medium text-[10px] opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search blocks and categories..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Categories">
            {categories.map((cat) => (
              <CommandItem
                key={`cat-${cat.name}`}
                value={`category ${cat.title} ${cat.name}`}
                onSelect={() => handleSelect(`/${cat.name}`)}
                className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span>{cat.title}</span>
                </div>
                <span className="text-muted-foreground text-xs">
                  {cat.count} {cat.count === 1 ? "block" : "blocks"}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Blocks">
            {blocks.map((block) => (
              <CommandItem
                key={`block-${block.name}`}
                value={`block ${block.title} ${block.name} ${block.category}`}
                onSelect={() => handleSelect(`/${block.category}/${block.name}`)}
                className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Box className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span>{block.title}</span>
                </div>
                <span className="text-[11px] text-muted-foreground/70 uppercase">
                  {block.category}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
