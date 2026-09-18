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
      href={`/${category.name}`}
      className={cn(
        "group preview-card flex flex-col justify-between overflow-hidden rounded-2xl border border-border hover:bg-muted/80 dark:bg-muted/90 bg-muted/60 transition-all duration-200 ",
        className,
      )}>
      {/* Representative Wireframe Skeleton Preview */}
      <div className="relative flex aspect-4/3 w-full items-center justify-center transition-colors">
        <span className="absolute top-2 right-2 rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-[11px] text-muted-foreground">
          {category.count} {category.count === 1 ? "block" : "blocks"}
        </span>
        <CategorySkeleton name={primaryBlockName} category={category.name} />
      </div>

      <div className="p-2">
        <div className="flex rounded-lg items-end justify-between p-4 bg-card">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-medium text-foreground text-sm underline-offset-4 group-hover:underline">
                {category.title}
              </h3>
            </div>

            <p className="max-w-[250px] truncate text-muted-foreground text-xs">{componentNames}</p>
          </div>

          <ArrowRight className="size-4.5 -rotate-45 transition-transform duration-200 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;
