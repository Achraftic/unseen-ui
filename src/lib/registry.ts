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

export interface AdjacentBlockItem {
  name: string;
  title: string;
  category: string;
}

/**
 * Returns the previous and next blocks in the registry sequence.
 */
export function getAdjacentBlocks(
  currentCategory: string,
  currentBlockName: string,
): { prev: AdjacentBlockItem | null; next: AdjacentBlockItem | null } {
  const allBlocks = getAllBlocks().filter((b) => b.category.toLowerCase() !== "dotmates");
  const currentIndex = allBlocks.findIndex(
    (b) =>
      b.name === currentBlockName && b.category.toLowerCase() === currentCategory.toLowerCase(),
  );

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const prevBlock = currentIndex > 0 ? allBlocks[currentIndex - 1] : null;
  const nextBlock = currentIndex < allBlocks.length - 1 ? allBlocks[currentIndex + 1] : null;

  return {
    prev: prevBlock
      ? { name: prevBlock.name, title: prevBlock.title, category: prevBlock.category }
      : null,
    next: nextBlock
      ? { name: nextBlock.name, title: nextBlock.title, category: nextBlock.category }
      : null,
  };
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
