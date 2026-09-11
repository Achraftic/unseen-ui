import type { CategorySummary } from "./registry";

export { cn } from "cn";

export const getComponentNames = (
  category: CategorySummary,
  blockTitleMap?: ReadonlyMap<string, string>,
) => {
  return category.blocks
    .map((bName) => blockTitleMap?.get(bName) || bName)
    .slice(0, 3)
    .join(", ");
};
