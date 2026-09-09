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
  return blocksManifest.categories.find(
    (cat) => cat.name.toLowerCase() === name.toLowerCase()
  );
}

export function getBlocksByCategory(category: string): BlockData[] {
  return getAllBlocks().filter(
    (block) => block.category.toLowerCase() === category.toLowerCase()
  );
}

export function getRelatedBlocks(
  category: string,
  currentBlockName: string,
  limit = 3
): BlockData[] {
  return getBlocksByCategory(category)
    .filter((b) => b.name !== currentBlockName)
    .slice(0, limit);
}
