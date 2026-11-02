import * as React from "react";
import { CategoryGalleryHeader } from "./category-gallery-header";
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
      className={cn("section-flow pb-[var(--section-py)] ", className)}>
      <CategoryGalleryHeader categoriesCount={categories.length} blocksCount={blocks.length} />

      {/* Grid of Main Component Groups */}
      <CategoryList categories={categories} blockTitleMap={blockTitleMap} />
    </section>
  );
}
