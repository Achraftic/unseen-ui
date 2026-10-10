import * as React from "react";
import { Layers } from "lucide-react";
import { CategoryList } from "./category-list";
import type { BlockData, CategorySummary } from "@/lib/registry";

import { cn } from "@/lib/utils";

export interface CategoryGalleryProps {
  readonly categories: readonly CategorySummary[];
  readonly blocks: readonly BlockData[];
  readonly className?: string;
}

export function CategoryGallery({ categories, blocks, className }: CategoryGalleryProps) {
  // Map block names to titles for quick preview names
  const blockTitleMap = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const b of blocks) {
      map.set(b.name, b.title);
    }
    return map;
  }, [blocks]);

  return (
    <section
      aria-label="Component Categories"
      className={cn("section-flow pb-[var(--section-py)]", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-medium text-muted-foreground text-xs">
          <Layers className="size-4" />
          <span>{categories.length} Component Groups</span>
          <span>•</span>
          <span>{blocks.length} Total Blocks</span>
        </div>
      </div>

      {/* Grid of Main Component Groups */}
      <CategoryList categories={categories} blockTitleMap={blockTitleMap} />
    </section>
  );
}
