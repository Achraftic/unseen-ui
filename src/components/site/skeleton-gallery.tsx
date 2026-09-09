"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CategorySkeleton } from "@/components/skeletons/category-skeleton";
import type { BlockData, CategorySummary } from "@/lib/registry";

interface SkeletonGalleryProps {
  blocks: BlockData[];
  categories: CategorySummary[];
}

export function SkeletonGallery({ blocks, categories }: SkeletonGalleryProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");

  const filteredBlocks = React.useMemo(() => {
    if (selectedCategory === "all") return blocks;
    return blocks.filter(
      (b) => b.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [blocks, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills with shadcn Button */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
        <Button
          type="button"
          variant={selectedCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("all")}
          className="h-8 rounded-lg px-3.5 text-xs font-medium"
        >
          All ({blocks.length})
        </Button>

        {categories.map((cat) => (
          <Button
            key={cat.name}
            type="button"
            variant={selectedCategory === cat.name ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(cat.name)}
            className="h-8 rounded-lg px-3.5 text-xs font-medium capitalize"
          >
            {cat.title} ({cat.count})
          </Button>
        ))}
      </div>

      {/* Skeleton Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredBlocks.map((block) => (
          <Link
            key={block.name}
            href={`/${block.category}/${block.name}`}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-foreground/30"
          >
            {/* Wireframe Skeleton Preview */}
            <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/20 transition-colors group-hover:bg-muted/40">
              <CategorySkeleton name={block.name} category={block.category} />
            </div>

            {/* Block Card Footer */}
            <div className="flex items-center justify-between p-4">
              <div>
                <h3 className="font-medium text-xs text-foreground transition-colors group-hover:underline underline-offset-4">
                  {block.title}
                </h3>
                <span className="text-[11px] text-muted-foreground capitalize">
                  {block.category}
                </span>
              </div>

              <span className="text-[10px] font-mono text-muted-foreground/60">
                View →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
