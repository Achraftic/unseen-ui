import { CategoryCard } from "./category-card";
import type { CategorySummary } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface CategoryListProps {
  readonly categories: readonly CategorySummary[];
  readonly blockTitleMap?: ReadonlyMap<string, string>;
  readonly className?: string;
}

export function CategoryList({ categories, blockTitleMap, className }: CategoryListProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3",
        className,
      )}>
      {categories.map((cat) => (
        <CategoryCard key={cat.name} category={cat} blockTitleMap={blockTitleMap} />
      ))}
    </div>
  );
}

export default CategoryList;
