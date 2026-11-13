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

export interface RegistryManifest {
  totalCount: number;
  categories: CategorySummary[];
  blocks: Record<string, BlockData>;
}

const KNOWN_PACKAGES: Record<string, string> = {
  "class-variance-authority": "class-variance-authority",
  "motion/react": "motion",
  motion: "motion",
  "framer-motion": "framer-motion",
  "next-themes": "next-themes",
  "developer-icons": "developer-icons",
  sonner: "sonner",
  "@lobehub/icons": "@lobehub/icons",
  "react-markdown": "react-markdown",
  "remark-gfm": "remark-gfm",
  "react-hook-form": "react-hook-form",
  zod: "zod",
  "@hookform/resolvers": "@hookform/resolvers",
  "@tanstack/react-table": "@tanstack/react-table",
};

// Dependencies already present in standard initialized shadcn/ui projects
const IGNORED_DEPENDENCIES = new Set(["clsx", "tailwind-merge", "lucide-react"]);

// Newly added components that get the "New" badge
const NEW_BLOCK_NAMES = new Set([
  "table-products",
  "table-crm",
  "not-found-slanted",
  "not-found-dashboard",
  "card-with-hover",
  "button-collection",
  "button-aurora",
  "button-tactile-gradient",
  "button-frosted-glass",
  "button-ambient-radiant",
  "button-soft-destructive",
  "button-tactile-wrap-pill",
  "button-solar-beam",
  "button-editorial-pill",
  "button-blurred-triangles",
  "dual-capsule-header",
  "hardware-pricing",
  "testimonial-masonry",
  "services-grid",
  "ai-model-selector",
  "editorial-faq",
  "admin-dashboard-layout",
  "capsule-pricing",
  "card-job",
  "otp-form",
  "studio-footer",
  "portfolio-footer",
  "dotmates-collection",
  "dotmate-pip",
  "dotmate-bea",
  "dotmate-juno",
]);

function extractMetadata(
  content: string,
  filename: string,
  category: string,
): { title: string; description: string; tags: string[]; isNew: boolean } {
  const jsDocMatch = content.match(/\/\*\*([\s\S]*?)\*\//);
  let title: string | undefined;
  let description: string | undefined;
  let tags: string[] = [];
  let isNew = false;

  const baseName = path.basename(filename, path.extname(filename));

  if (jsDocMatch) {
    const doc = jsDocMatch[1];
    const titleMatch = doc.match(/@title\s+"([^"]+)"/);
    const descMatch = doc.match(/@description\s+"([^"]+)"/);
    const tagsMatch = doc.match(/@tags\s+([^\r\n]+)/);
    const newMatch = doc.match(/@(new|isNew)/i);

    if (titleMatch) title = titleMatch[1];
    if (descMatch) description = descMatch[1];
    if (tagsMatch) {
      tags = tagsMatch[1]
        .replace(/"/g, "")
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
    }
    if (newMatch) isNew = true;
  }

  if (NEW_BLOCK_NAMES.has(baseName)) {
    isNew = true;
  }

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

  if (tags.length === 0) {
    // Generate intelligent default tags from category and name
    const tokens = baseName.split("-").filter((t) => !/^\d+$/.test(t));
    tags = Array.from(new Set([category.toLowerCase(), ...tokens]));
  }

  return { title, description, tags, isNew };
}

function extractExportInfo(
  content: string,
  fallbackName: string,
): { exportName: string; isDefaultExport: boolean } {
  const defaultFnMatch = content.match(/export\s+default\s+function\s+([A-Za-z0-9_]+)/);
  if (defaultFnMatch) {
    return { exportName: defaultFnMatch[1], isDefaultExport: true };
  }
  const defaultIdMatch = content.match(/export\s+default\s+([A-Za-z0-9_]+)\s*;/);
  if (defaultIdMatch) {
    return { exportName: defaultIdMatch[1], isDefaultExport: true };
  }
  const namedFnMatch = content.match(/export\s+function\s+([A-Za-z0-9_]+)/);
  if (namedFnMatch) {
    return { exportName: namedFnMatch[1], isDefaultExport: false };
  }
  const pascal = fallbackName
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  return { exportName: pascal, isDefaultExport: true };
}

function extractDependencies(content: string, registryBlockNames: Set<string>) {
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  const importRegex = /import\s+(?:[\s\S]*?from\s+)?["']([^"']+)["']/g;
  let match: RegExpExecArray | null = importRegex.exec(content);

  while (match !== null) {
    const importPath = match[1];

    // Check external dependencies
    for (const [key, pkg] of Object.entries(KNOWN_PACKAGES)) {
      if (importPath === key || importPath.startsWith(`${key}/`)) {
        dependencies.add(pkg);
      }
    }

    // Check registry dependencies: @/components/ui/xyz
    if (importPath.startsWith("@/components/ui/")) {
      const parts = importPath.split("/");
      const uiName = parts[parts.length - 1].replace(/\.tsx?$/, "");
      if (uiName) registryDependencies.add(uiName);
    }

    if (importPath.startsWith("./")) {
      const blockName = path.basename(importPath).replace(/\.tsx?$/, "");
      if (registryBlockNames.has(blockName)) registryDependencies.add(blockName);
    }

    match = importRegex.exec(content);
  }

  return {
    dependencies: Array.from(dependencies).filter((d) => !IGNORED_DEPENDENCIES.has(d)),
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
  const registryBlockNames = new Set(
    categories.flatMap((category) =>
      fs
        .readdirSync(path.join(COMPONENTS_DIR, category))
        .filter((file) => file.endsWith(".tsx"))
        .map((file) => path.basename(file, ".tsx")),
    ),
  );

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

      function cleanSourceCode(content: string): string {
        let cleaned = content.replace(/^\/\*\*[\s\S]*?@title[\s\S]*?\*\/\r?\n?/m, "").trimStart();

        // Strip standalone demo/example functions: Sizes, WithIcon, Preview
        cleaned = cleaned.replace(
          /export\s+function\s+[A-Za-z0-9_]*(?:Sizes|WithIcon|Preview)\s*\([^)]*\)\s*\{[\s\S]*?\n\}\r?\n?/g,
          "",
        );
        // Strip default preview export wrappers: export default function *Preview() { ... }
        cleaned = cleaned.replace(
          /export\s+default\s+function\s+[A-Za-z0-9_]*Preview\s*\([^)]*\)\s*\{[\s\S]*?\n\}\r?\n?/g,
          "",
        );

        return cleaned.trim();
      }

      const cleanedCode = cleanSourceCode(content);
      const { title, description, tags, isNew } = extractMetadata(content, file, category);
      const { dependencies, registryDependencies } = extractDependencies(
        cleanedCode,
        registryBlockNames,
      );
      const { exportName, isDefaultExport } = extractExportInfo(cleanedCode, name);

      blocks[name] = {
        name,
        title,
        description,
        category,
        path: relativePath,
        code: cleanedCode,
        dependencies,
        registryDependencies: registryDependencies.filter((d) => d !== name),
        tags,
        isNew,
        exportName,
        isDefaultExport,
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
    "export const BLOCK_COMPONENTS: Record<string, ComponentType> = {",
  ];

  for (const [name, block] of Object.entries(blocks)) {
    const importPath = `@content/components/${block.category}/${name}`;
    importLines.push(`  "${name}": dynamic(() => import("${importPath}"), { ssr: false }),`);
  }

  importLines.push("};");
  importLines.push("");
  importLines.push("export function getBlockComponent(name: string): ComponentType | undefined {");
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
