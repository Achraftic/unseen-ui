import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategorySkeleton } from "@/components/skeletons/category-skeleton";
import type { CategorySummary } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface CategoryCardProps {
  readonly category: CategorySummary;
  readonly blockTitleMap?: ReadonlyMap<string, string>;
  readonly className?: string;
}

export function CategoryCard({ category, blockTitleMap, className }: CategoryCardProps) {
  const primaryBlockName = category.blocks[0] || category.name;
  const componentNames = category.blocks
    .map((bName) => blockTitleMap?.get(bName) || bName)
    .slice(0, 3)
    .join(", ");
  const hasMore = category.blocks.length > 3;

  return (
    <Link
      href={`/${category.name}`}
      className={cn(
        "group preview-card flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200",
        className,
      )}>
      {/* Representative Wireframe Skeleton Preview */}
      <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/40 transition-colors group-hover:bg-muted/60">
        <CategorySkeleton name={primaryBlockName} category={category.name} />
      </div>

      {/* Card Meta Content */}
      <div className="flex flex-col justify-between space-y-3 p-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-medium text-foreground text-sm underline-offset-4 group-hover:underline">
              {category.title}
            </h3>
            <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-[11px] text-muted-foreground">
              {category.count} {category.count === 1 ? "block" : "blocks"}
            </span>
          </div>

          <p className="line-clamp-1 text-muted-foreground text-xs">
            {componentNames}
            {hasMore ? `, +${category.blocks.length - 3} more` : ""}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 font-medium text-muted-foreground text-xs transition-colors group-hover:text-foreground">
          <span>View all {category.title.toLowerCase()}</span>
          <ArrowRight className="size-3.5 -rotate-45 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;
