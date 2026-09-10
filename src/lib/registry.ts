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

export interface SearchCategoryItem {
  name: string;
  title: string;
  count: number;
}

export interface SearchBlockItem {
  name: string;
  title: string;
  category: string;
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
  }));
  return { categories, blocks };
}
