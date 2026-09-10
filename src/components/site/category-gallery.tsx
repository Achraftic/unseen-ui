"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { CategorySkeleton } from "@/components/skeletons/category-skeleton";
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-medium text-muted-foreground text-xs">
          <Layers className="size-4" />
          <span>{categories.length} Component Groups</span>
          <span>•</span>
          <span>{blocks.length} Total Blocks</span>
        </div>
      </div>

      {/* Grid of Main Component Groups */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {categories.map((cat) => {
          const primaryBlockName = cat.blocks[0] || cat.name;
          const componentNames = cat.blocks
            .map((bName) => blockTitleMap.get(bName) || bName)
            .slice(0, 3)
            .join(", ");
          const hasMore = cat.blocks.length > 3;

          return (
            <Link
              key={cat.name}
              href={`/${cat.name}`}
              className="group preview-card flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200">
              {/* Representative Wireframe Skeleton Preview */}
              <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/40 transition-colors group-hover:bg-muted/60">
                <CategorySkeleton name={primaryBlockName} category={cat.name} />
              </div>

              {/* Card Meta Content */}
              <div className="flex flex-col justify-between space-y-3 p-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-medium text-foreground text-sm underline-offset-4 group-hover:underline">
                      {cat.title}
                    </h3>
                    <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-[11px] text-muted-foreground">
                      {cat.count} {cat.count === 1 ? "block" : "blocks"}
                    </span>
                  </div>

                  <p className="line-clamp-1 text-muted-foreground text-xs">
                    {componentNames}
                    {hasMore ? `, +${cat.blocks.length - 3} more` : ""}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 font-medium text-muted-foreground text-xs transition-colors group-hover:text-foreground">
                  <span>View all {cat.title.toLowerCase()}</span>
                  <ArrowRight className="size-3.5 -rotate-45 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
