import { REGISTRY_CATALOG_NAME, SITE_URL } from "../src/lib/constants";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.join(__dirname, "..");
const COMPONENTS_DIR = path.join(ROOT_DIR, "content/components");
const PUBLIC_R_DIR = path.join(ROOT_DIR, "public/r");

// Known external packages mapping
const KNOWN_PACKAGES: Record<string, string> = {
  cn: "cn",
  "lucide-react": "lucide-react",
  clsx: "clsx",
  "tailwind-merge": "tailwind-merge",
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
};

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
  content: string;
}

interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:block";
  title: string;
  description: string;
  registryDependencies: string[];
  dependencies: string[];
  files: RegistryFile[];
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
    description = `A pre-built ${title} ${categoryTitle} block for your application.`;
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
      if (uiName) {
        registryDependencies.add(uiName);
      }
    }

    match = importRegex.exec(content);
  }

  // cn() utility implies clsx & tailwind-merge
  if (content.includes("cn(")) {
    dependencies.add("clsx");
    dependencies.add("tailwind-merge");
  }

  return {
    dependencies: Array.from(dependencies),
    registryDependencies: Array.from(registryDependencies),
  };
}

function cleanSourceCode(content: string): string {
  return content.replace(/^\/\*\*[\s\S]*?@title[\s\S]*?\*\/\r?\n?/m, "").trimStart();
}

export function generateRegistry() {
  if (!fs.existsSync(COMPONENTS_DIR)) {
    console.log("No content/components directory found. Skipping registry generation.");
    return;
  }

  if (!fs.existsSync(PUBLIC_R_DIR)) {
    fs.mkdirSync(PUBLIC_R_DIR, { recursive: true });
  } else {
    // Clean old files in public/r to prevent obsolete files from lingering
    const oldFiles = fs.readdirSync(PUBLIC_R_DIR);
    for (const file of oldFiles) {
      if (file.endsWith(".json")) {
        fs.unlinkSync(path.join(PUBLIC_R_DIR, file));
      }
    }
  }

  const categories = fs.readdirSync(COMPONENTS_DIR).filter((item) => {
    return fs.statSync(path.join(COMPONENTS_DIR, item)).isDirectory();
  });

  let totalBlocks = 0;
  const allItems: RegistryItem[] = [];

  for (const category of categories) {
    const catDir = path.join(COMPONENTS_DIR, category);
    const files = fs.readdirSync(catDir).filter((file) => file.endsWith(".tsx"));

    for (const file of files) {
      const fullPath = path.join(catDir, file);
      const content = fs.readFileSync(fullPath, "utf-8");
      const name = path.basename(file, ".tsx");
      const relativePath = `content/components/${category}/${file}`;

      const { title, description } = extractMetadata(content, file, category);
      const { dependencies, registryDependencies } = extractDependencies(content);
      const cleanContent = cleanSourceCode(content);

      // Avoid self-reference in registryDependencies
      const filteredRegDeps = registryDependencies.filter((dep) => dep !== name);

      const registryItem: RegistryItem = {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name,
        type: "registry:block",
        title,
        description,
        registryDependencies: filteredRegDeps,
        dependencies,
        files: [
          {
            path: relativePath,
            type: "registry:component",
            target: `components/${name}.tsx`,
            content: cleanContent,
          },
        ],
        categories: [category],
      };

      // For dotmate-* blocks, attach the core dotmates dependencies
      if (category === "dotmates") {
        const avatarCompName = name.replace("dotmate-", "");
        const pascalName = avatarCompName.charAt(0).toUpperCase() + avatarCompName.slice(1);
        const DOTMATES_SRC_DIR = path.join(ROOT_DIR, "src/components/dotmates");

        if (fs.existsSync(DOTMATES_SRC_DIR)) {
          const requiredFiles = [
            "AvatarBase.tsx",
            "shapes.ts",
            "types.ts",
            "faces.tsx",
            "accessories.tsx",
          ];
          if (fs.existsSync(path.join(DOTMATES_SRC_DIR, `${pascalName}.tsx`))) {
            requiredFiles.push(`${pascalName}.tsx`);
          }

          const extraFiles: RegistryFile[] = requiredFiles
            .filter((rf) => fs.existsSync(path.join(DOTMATES_SRC_DIR, rf)))
            .map((rf) => ({
              path: `src/components/dotmates/${rf}`,
              type: "registry:component",
              target: `components/dotmates/${rf}`,
              content: fs.readFileSync(path.join(DOTMATES_SRC_DIR, rf), "utf-8"),
            }));

          registryItem.files.push(...extraFiles);
        }
      }

      // For button-collection-01, bundle the individual button component files
      if (category === "buttons" && name === "button-collection-01") {
        const buttonFiles = fs
          .readdirSync(catDir)
          .filter((f) => f.endsWith(".tsx") && f !== "button-collection-01.tsx");

        for (const bf of buttonFiles) {
          const bfPath = path.join(catDir, bf);
          registryItem.files.push({
            path: `content/components/buttons/${bf}`,
            type: "registry:component",
            target: `components/${bf}`,
            content: cleanSourceCode(fs.readFileSync(bfPath, "utf-8")),
          });
        }
      }

      const outPath = path.join(PUBLIC_R_DIR, `${name}.json`);
      fs.writeFileSync(outPath, JSON.stringify(registryItem, null, 2), "utf-8");
      allItems.push(registryItem);
      totalBlocks++;
    }
  }

  // Generate unified dotmates suite bundle
  const DOTMATES_SRC_DIR = path.join(ROOT_DIR, "src/components/dotmates");
  if (fs.existsSync(DOTMATES_SRC_DIR)) {
    const dotmatesFiles = fs.readdirSync(DOTMATES_SRC_DIR);
    const bundleFiles: RegistryFile[] = [];

    for (const f of dotmatesFiles) {
      if (f.endsWith(".tsx") || f.endsWith(".ts")) {
        const filePath = path.join(DOTMATES_SRC_DIR, f);
        const fileContent = fs.readFileSync(filePath, "utf-8");
        bundleFiles.push({
          path: `src/components/dotmates/${f}`,
          type: "registry:component",
          target: `components/dotmates/${f}`,
          content: fileContent,
        });
      }
    }

    const dotmatesBundleItem: RegistryItem = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "dotmates",
      type: "registry:block",
      title: "DotMates Vector Avatars",
      description:
        "Complete collection of 20 expressive vector avatar characters with customizable colors, expressions, and accessories.",
      registryDependencies: [],
      dependencies: [],
      files: bundleFiles,
      categories: ["dotmates"],
    };

    fs.writeFileSync(
      path.join(PUBLIC_R_DIR, "dotmates.json"),
      JSON.stringify(dotmatesBundleItem, null, 2),
      "utf-8",
    );
    allItems.push(dotmatesBundleItem);
    totalBlocks++;
  }

  // Generate official shadcn registry catalog manifest
  const catalog = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: REGISTRY_CATALOG_NAME,
    homepage: SITE_URL,
    items: allItems,
  };
  fs.writeFileSync(
    path.join(PUBLIC_R_DIR, "registry.json"),
    JSON.stringify(catalog, null, 2),
    "utf-8",
  );

  console.log(`Generated ${totalBlocks} registry items and registry.json catalog in public/r/`);
}

generateRegistry();
