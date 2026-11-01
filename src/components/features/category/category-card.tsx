import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategorySkeleton } from "@/components/skeletons/category-skeleton";
import type { CategorySummary } from "@/lib/registry";
import { cn, getComponentNames } from "@/lib/utils";

export interface CategoryCardProps {
  readonly category: CategorySummary;
  readonly blockTitleMap?: ReadonlyMap<string, string>;
  readonly className?: string;
}

export function CategoryCard({ category, blockTitleMap, className }: CategoryCardProps) {
  const primaryBlockName = category.blocks[0] || category.name;
  const componentNames = getComponentNames(category, blockTitleMap);
  const _hasMore = category.blocks.length > 3;

  return (
    <Link
      href={`/${category.name}/${primaryBlockName}`}
      className={cn(
        "group bg-card inset-control-shadow text-card-foreground flex flex-col justify-between overflow-hidden rounded-2xl shadow-xs inset-shadow-sm! dark:inset-shadow-xs!",
        className,
      )}>
      {/* Representative Wireframe Skeleton Preview */}
      <div className="relative flex aspect-4/3 w-full items-center justify-center transition-colors">
        <span className="border-border bg-muted text-muted-foreground absolute top-2 right-2 rounded-md border px-2 py-0.5 text-[11px] font-medium">
          {category.count} {category.count === 1 ? "block" : "blocks"}
        </span>
        <CategorySkeleton name={primaryBlockName} category={category.name} />
      </div>

      <div className="p-2">
        <div className="bg-muted/80 inset-control-shadow inset-shadow-muted flex items-end justify-between rounded-lg p-4 inset-shadow-xs outline-none">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-foreground text-sm font-medium underline-offset-4 group-hover:underline">
                {category.title}
              </h2>
            </div>

            <p className="text-muted-foreground max-w-[250px] truncate text-xs">{componentNames}</p>
          </div>

          <ArrowRight className="text-muted-foreground size-4.5 -rotate-45" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;
