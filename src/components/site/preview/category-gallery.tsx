import * as React from "react";
import { Layers } from "lucide-react";
import { CategoryList } from "./category-list";
import type { BlockData, CategorySummary } from "@/lib/registry";

export interface CategoryGalleryProps {
  readonly categories: readonly CategorySummary[];
  readonly blocks: readonly BlockData[];
}

export function CategoryGallery({ categories, blocks }: CategoryGalleryProps) {
  // Map block names to titles for quick preview names
  const blockTitleMap = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const b of blocks) {
      map.set(b.name, b.title);
    }
    return map;
  }, [blocks]);

  return (
    <div className="section-flow">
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
    </div>
  );
}
