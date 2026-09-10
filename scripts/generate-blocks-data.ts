import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.join(__dirname, "..");
const COMPONENTS_DIR = path.join(ROOT_DIR, "content/components");
const OUT_DIR = path.join(ROOT_DIR, "src/lib");
const OUT_FILE = path.join(OUT_DIR, "blocks-data.json");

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

export interface RegistryManifest {
  totalCount: number;
  categories: CategorySummary[];
  blocks: Record<string, BlockData>;
}

function extractMetadata(
  content: string,
  filename: string,
  category: string,
): { title: string; description: string } {
  const jsDocMatch = content.match(/\/\*\*([\s\S]*?)\*\//);
  let title: string | undefined;
  let description: string | undefined;

  if (jsDocMatch) {
    const doc = jsDocMatch[1];
    const titleMatch = doc.match(/@title\s+"([^"]+)"/);
    const descMatch = doc.match(/@description\s+"([^"]+)"/);
    if (titleMatch) title = titleMatch[1];
    if (descMatch) description = descMatch[1];
  }

  const baseName = path.basename(filename, path.extname(filename));

  if (!title) {
    title = baseName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  if (!description) {
    const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
    description = `A pre-built ${title} ${categoryTitle} block.`;
  }

  return { title, description };
}

function extractDependencies(content: string) {
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  const importRegex = /import\s+(?:[\s\S]*?from\s+)?["']([^"']+)["']/g;
  let match: RegExpExecArray | null = importRegex.exec(content);

  while (match !== null) {
    const importPath = match[1];

    if (importPath.startsWith("@/components/ui/")) {
      const parts = importPath.split("/");
      const uiName = parts[parts.length - 1].replace(/\.tsx?$/, "");
      if (uiName) registryDependencies.add(uiName);
    }

    match = importRegex.exec(content);
  }

  return {
    dependencies: Array.from(dependencies),
    registryDependencies: Array.from(registryDependencies),
  };
}

export function generateBlocksData() {
  if (!fs.existsSync(COMPONENTS_DIR)) {
    console.log("No content/components directory found. Creating empty blocks data.");
    if (!fs.existsSync(OUT_DIR)) {
      fs.mkdirSync(OUT_DIR, { recursive: true });
    }
    fs.writeFileSync(
      OUT_FILE,
      JSON.stringify({ totalCount: 0, categories: [], blocks: {} }, null, 2),
    );
    return;
  }

  const categories = fs.readdirSync(COMPONENTS_DIR).filter((item) => {
    return fs.statSync(path.join(COMPONENTS_DIR, item)).isDirectory();
  });

  const blocks: Record<string, BlockData> = {};
  const categorySummaries: CategorySummary[] = [];
  let totalCount = 0;

  for (const category of categories) {
    const catDir = path.join(COMPONENTS_DIR, category);
    const files = fs.readdirSync(catDir).filter((file) => file.endsWith(".tsx"));
    const catBlockNames: string[] = [];

    for (const file of files) {
      const fullPath = path.join(catDir, file);
      const content = fs.readFileSync(fullPath, "utf-8");
      const name = path.basename(file, ".tsx");
      const relativePath = `content/components/${category}/${file}`;

      const { title, description } = extractMetadata(content, file, category);
      const { dependencies, registryDependencies } = extractDependencies(content);

      function cleanSourceCode(content: string): string {
        return content.replace(/^\/\*\*[\s\S]*?@title[\s\S]*?\*\/\r?\n?/m, "").trimStart();
      }

      blocks[name] = {
        name,
        title,
        description,
        category,
        path: relativePath,
        code: cleanSourceCode(content),
        dependencies,
        registryDependencies: registryDependencies.filter((d) => d !== name),
      };

      catBlockNames.push(name);
      totalCount++;
    }

    const catTitle = category
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    categorySummaries.push({
      name: category,
      title: catTitle,
      count: catBlockNames.length,
      blocks: catBlockNames,
    });
  }

  const manifest: RegistryManifest = {
    totalCount,
    categories: categorySummaries,
    blocks,
  };

  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  fs.writeFileSync(OUT_FILE, JSON.stringify(manifest, null, 2), "utf-8");

  // Also generate src/lib/block-components.tsx for dynamic component rendering
  const importLines: string[] = [
    "// This file is auto-generated by scripts/generate-blocks-data.ts",
    "// Do not edit manually.",
    '"use client";',
    "",
    'import dynamic from "next/dynamic";',
    'import type { ComponentType } from "react";',
    "",
    "export const BLOCK_COMPONENTS: Record<string, ComponentType<any>> = {",
  ];

  for (const [name, block] of Object.entries(blocks)) {
    const importPath = `@content/components/${block.category}/${name}`;
    importLines.push(`  "${name}": dynamic(() => import("${importPath}"), { ssr: false }),`);
  }

  importLines.push("};");
  importLines.push("");
  importLines.push(
    "export function getBlockComponent(name: string): ComponentType<any> | undefined {",
  );
  importLines.push("  return BLOCK_COMPONENTS[name];");
  importLines.push("}");
  importLines.push("");

  const COMPONENT_MAP_FILE = path.join(OUT_DIR, "block-components.tsx");
  fs.writeFileSync(COMPONENT_MAP_FILE, importLines.join("\n"), "utf-8");

  console.log(
    `Generated blocks data manifest with ${totalCount} blocks across ${categorySummaries.length} categories in src/lib/blocks-data.json and src/lib/block-components.tsx`,
  );
}

generateBlocksData();
