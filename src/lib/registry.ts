import blocksManifest from "./blocks-data.json";

export interface BlockData {
  name: string;
  title: string;
  description: string;
  category: string;
  path: string;
  code: string;
  dependencies: string[];
  registryDependencies: string[];
  tags?: string[];
  isNew?: boolean;
  exportName?: string;
  isDefaultExport?: boolean;
}

export interface CategorySummary {
  name: string;
  title: string;
  count: number;
  blocks: string[];
}

export function getAllBlocks(): BlockData[] {
  return Object.values(blocksManifest.blocks);
}

export function getBlock(name: string): BlockData | undefined {
  return (blocksManifest.blocks as Record<string, BlockData>)[name];
}

export function getCategories(): CategorySummary[] {
  return blocksManifest.categories;
}

export function getCategory(name: string): CategorySummary | undefined {
  return blocksManifest.categories.find((cat) => cat.name.toLowerCase() === name.toLowerCase());
}

export function getBlocksByCategory(category: string): BlockData[] {
  return getAllBlocks().filter((block) => block.category.toLowerCase() === category.toLowerCase());
}

export function getRelatedBlocks(
  category: string,
  currentBlockName: string,
  limit = 3,
): BlockData[] {
  return getBlocksByCategory(category)
    .filter((b) => b.name !== currentBlockName)
    .slice(0, limit);
}

/**
 * Returns blocks from other categories for cross-category exploration.
 */
export function getExploreMoreBlocks(
  currentCategory: string,
  currentBlockName: string,
  limit = 3,
): BlockData[] {
  const otherBlocks = getAllBlocks().filter(
    (b) =>
      b.name !== currentBlockName && b.category.toLowerCase() !== currentCategory.toLowerCase(),
  );

  // Pick unique categories for diversity
  const selected: BlockData[] = [];
  const seenCategories = new Set<string>();

  for (const block of otherBlocks) {
    if (!seenCategories.has(block.category)) {
      seenCategories.add(block.category);
      selected.push(block);
      if (selected.length >= limit) break;
    }
  }

  // If we still need more, fill with remaining other blocks
  if (selected.length < limit) {
    for (const block of otherBlocks) {
      if (!selected.some((s) => s.name === block.name)) {
        selected.push(block);
        if (selected.length >= limit) break;
      }
    }
  }

  return selected;
}

export interface SearchCategoryItem {
  name: string;
  title: string;
  count: number;
}

export interface SearchBlockItem {
  name: string;
  title: string;
  category: string;
  tags?: string[];
  isNew?: boolean;
}

export function getSearchData(): {
  categories: SearchCategoryItem[];
  blocks: SearchBlockItem[];
} {
  const categories = blocksManifest.categories.map((c) => ({
    name: c.name,
    title: c.title,
    count: c.count,
  }));
  const blocks = Object.values(blocksManifest.blocks).map((b) => ({
    name: b.name,
    title: b.title,
    category: b.category,
    tags: (b as BlockData).tags,
    isNew: (b as BlockData).isNew,
  }));
  return { categories, blocks };
}
