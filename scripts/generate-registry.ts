import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.join(__dirname, "..");
const COMPONENTS_DIR = path.join(ROOT_DIR, "content/components");
const REGISTRY_DIR = path.join(ROOT_DIR, "public/r");
const REGISTRY_INDEX_FILE = path.join(REGISTRY_DIR, "registry.json");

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

interface RegistryItem {
  $schema: string;
  name: string;
  type: string;
  title: string;
  description: string;
  registryDependencies: string[];
  dependencies: string[];
  files: {
    path: string;
    type: string;
    target: string;
    content: string;
  }[];
  categories: string[];
}

function extractMetadata(
  content: string,
  filename: string,
  category: string,
): { title: string; description: string } {
  const jsDocMatch = content.match(/\/\*\*([\s\S]*?)\*\//);
  let title: string | undefined;
  let description: string | undefined;

  const baseName = path.basename(filename, path.extname(filename));

  if (jsDocMatch) {
    const doc = jsDocMatch[1];
    const titleMatch = doc.match(/@title\s+"([^"]+)"/);
    const descMatch = doc.match(/@description\s+"([^"]+)"/);

    if (titleMatch) title = titleMatch[1];
    if (descMatch) description = descMatch[1];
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

  return { title, description };
}

function extractDependencies(content: string, registryBlockNames: Set<string>) {
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  const importRegex = /import\s+(?:[\s\S]*?from\s+)?["']([^"']+)["']/g;
  let match: RegExpExecArray | null = importRegex.exec(content);

  while (match !== null) {
    const importPath = match[1];

    for (const [key, pkg] of Object.entries(KNOWN_PACKAGES)) {
      if (importPath === key || importPath.startsWith(`${key}/`)) {
        dependencies.add(pkg);
      }
    }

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

export function generateRegistry() {
  if (!fs.existsSync(COMPONENTS_DIR)) {
    console.log("No content/components directory found.");
    return;
  }

  if (!fs.existsSync(REGISTRY_DIR)) {
    fs.mkdirSync(REGISTRY_DIR, { recursive: true });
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

  const registryItems: RegistryItem[] = [];
  const currentBlockNames = new Set<string>();

  for (const category of categories) {
    const catDir = path.join(COMPONENTS_DIR, category);
    const files = fs.readdirSync(catDir).filter((file) => file.endsWith(".tsx"));

    for (const file of files) {
      const fullPath = path.join(catDir, file);
      const content = fs.readFileSync(fullPath, "utf-8");
      const name = path.basename(file, ".tsx");
      currentBlockNames.add(name);

      const relativePath = `content/components/${category}/${file}`;
      const cleanedCode = cleanSourceCode(content);
      const { title, description } = extractMetadata(content, file, category);
      const { dependencies, registryDependencies } = extractDependencies(
        cleanedCode,
        registryBlockNames,
      );

      const registryItem: RegistryItem = {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name,
        type: "registry:block",
        title,
        description,
        registryDependencies: registryDependencies.filter((d) => d !== name),
        dependencies,
        files: [
          {
            path: relativePath,
            type: "registry:component",
            target: `components/${file}`,
            content: cleanedCode,
          },
        ],
        categories: [category],
      };

      // Bundle complete dotmates primitives for any dotmate-* block or dotmates-collection
      const DOTMATES_SRC_DIR = path.join(ROOT_DIR, "src/components/dotmates");
      if (category === "dotmates" && fs.existsSync(DOTMATES_SRC_DIR)) {
        if (!registryItem.dependencies.includes("motion")) {
          registryItem.dependencies.push("motion");
        }

        const requiredFiles = [
          "avatar-base.tsx",
          "shapes.ts",
          "types.ts",
          "faces.tsx",
          "accessories.tsx",
          "animated-face.tsx",
        ];

        if (name === "dotmates-collection") {
          // Add all avatar files and index.ts for the complete collection block
          const dotmateSrcFiles = fs.readdirSync(DOTMATES_SRC_DIR);
          for (const df of dotmateSrcFiles) {
            if (df.endsWith(".tsx") || df.endsWith(".ts")) {
              if (!requiredFiles.includes(df)) {
                requiredFiles.push(df);
              }
            }
          }
        } else if (name.startsWith("dotmate-")) {
          // Individual dotmate block: e.g. dotmate-bea -> bea.tsx
          const avatarName = name.replace("dotmate-", "");
          const specificFile = `${avatarName}.tsx`;
          if (fs.existsSync(path.join(DOTMATES_SRC_DIR, specificFile))) {
            requiredFiles.push(specificFile);
          }
        }

        for (const rf of requiredFiles) {
          const rfPath = path.join(DOTMATES_SRC_DIR, rf);
          if (fs.existsSync(rfPath)) {
            registryItem.files.push({
              path: `src/components/dotmates/${rf}`,
              type: "registry:component",
              target: `components/dotmates/${rf}`,
              content: fs.readFileSync(rfPath, "utf-8"),
            });
          }
        }
      }

      // Also bundle dotmates/bea for floating-chat-button which uses Bea
      if (name === "floating-chat-button" && fs.existsSync(DOTMATES_SRC_DIR)) {
        if (!registryItem.dependencies.includes("motion")) {
          registryItem.dependencies.push("motion");
        }

        const requiredFiles = [
          "avatar-base.tsx",
          "shapes.ts",
          "types.ts",
          "faces.tsx",
          "accessories.tsx",
          "animated-face.tsx",
          "bea.tsx",
          "index.ts",
        ];

        for (const rf of requiredFiles) {
          const rfPath = path.join(DOTMATES_SRC_DIR, rf);
          if (fs.existsSync(rfPath)) {
            registryItem.files.push({
              path: `src/components/dotmates/${rf}`,
              type: "registry:component",
              target: `components/dotmates/${rf}`,
              content: fs.readFileSync(rfPath, "utf-8"),
            });
          }
        }
      }

      registryItems.push(registryItem);

      // Write individual registry item JSON
      const itemFile = path.join(REGISTRY_DIR, `${name}.json`);
      fs.writeFileSync(itemFile, JSON.stringify(registryItem, null, 2), "utf-8");
    }
  }

  // Remove obsolete JSON files that no longer correspond to components
  const existingJsonFiles = fs.readdirSync(REGISTRY_DIR).filter((file) => file.endsWith(".json"));
  for (const jsonFile of existingJsonFiles) {
    if (jsonFile === "registry.json") continue;
    const blockName = path.basename(jsonFile, ".json");
    if (!currentBlockNames.has(blockName)) {
      console.log(`Cleaning obsolete registry file: ${jsonFile}`);
      fs.unlinkSync(path.join(REGISTRY_DIR, jsonFile));
    }
  }

  // Sort alphabetically by name
  registryItems.sort((a, b) => a.name.localeCompare(b.name));

  const registryManifest = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "unseen-ui",
    homepage: "https://unseen-ui.vercel.app",
    items: registryItems,
  };

  fs.writeFileSync(REGISTRY_INDEX_FILE, JSON.stringify(registryManifest, null, 2), "utf-8");

  console.log(
    `Generated registry for ${registryItems.length} blocks in public/r/ and updated public/r/registry.json`,
  );
}

generateRegistry();
