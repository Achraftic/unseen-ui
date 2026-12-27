import fs from "node:fs";
import path from "node:path";
import {
  COMPONENTS_DIR,
  DOTMATES_CORE_FILES,
  DOTMATES_SRC_DIR,
  HOOKS_SRC_DIR,
  REGISTRY_DIR,
  REGISTRY_INDEX_FILE,
  UI_SRC_DIR,
  cleanSourceCode,
  extractDependencies,
  extractMetadata,
  getAllRegistryBlockNames,
  getAllRegistryCategories,
  getRegistryItemUrl,
} from "./registry-utils";

interface RegistryItemFile {
  path: string;
  type: string;
  target: string;
  content: string;
}

interface RegistryItem {
  $schema: string;
  name: string;
  type: string;
  title: string;
  description: string;
  registryDependencies: string[];
  dependencies: string[];
  files: RegistryItemFile[];
  categories: string[];
}

function addUnique(list: string[], value: string) {
  if (!list.includes(value)) list.push(value);
}

function buildPrimitiveItems(): RegistryItem[] {
  const primitives: RegistryItem[] = [];

  // 1. Custom UI: message-scroller
  const messageScrollerPath = path.join(UI_SRC_DIR, "message-scroller.tsx");
  if (fs.existsSync(messageScrollerPath)) {
    const content = fs.readFileSync(messageScrollerPath, "utf-8");
    const { dependencies, registryDependencies } = extractDependencies(content, new Set());
    primitives.push({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "message-scroller",
      type: "registry:ui",
      title: "Message Scroller",
      description:
        "Headless anchored scroll viewport for streaming AI chat transcripts and turn navigation.",
      registryDependencies,
      dependencies,
      files: [
        {
          path: "src/components/ui/message-scroller.tsx",
          type: "registry:ui",
          target: "components/ui/message-scroller.tsx",
          content,
        },
      ],
      categories: ["ui"],
    });
  }

  // 2. Custom Hook: use-mobile
  const useMobilePath = path.join(HOOKS_SRC_DIR, "use-mobile.ts");
  if (fs.existsSync(useMobilePath)) {
    const content = fs.readFileSync(useMobilePath, "utf-8");
    const { dependencies, registryDependencies } = extractDependencies(content, new Set());
    primitives.push({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "use-mobile",
      type: "registry:hook",
      title: "useIsMobile Hook",
      description: "Responsive media-query hook that detects mobile viewport widths.",
      registryDependencies,
      dependencies,
      files: [
        {
          path: "src/hooks/use-mobile.ts",
          type: "registry:hook",
          target: "hooks/use-mobile.ts",
          content,
        },
      ],
      categories: ["hooks"],
    });
  }

  // 3. Shared DotMates runtime primitives
  if (fs.existsSync(DOTMATES_SRC_DIR)) {
    const files: RegistryItemFile[] = [];
    const deps = new Set<string>();
    const regDeps = new Set<string>();

    for (const rf of DOTMATES_CORE_FILES) {
      const rfPath = path.join(DOTMATES_SRC_DIR, rf);
      if (!fs.existsSync(rfPath)) continue;
      const content = fs.readFileSync(rfPath, "utf-8");
      const extracted = extractDependencies(content, new Set());
      for (const d of extracted.dependencies) deps.add(d);
      for (const rd of extracted.registryDependencies) regDeps.add(rd);

      files.push({
        path: `src/components/dotmates/${rf}`,
        type: "registry:component",
        target: `components/dotmates/${rf}`,
        content,
      });
    }

    primitives.push({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "dotmates-core",
      type: "registry:component",
      title: "DotMates Core",
      description:
        "Shared SVG avatar renderer, shapes, faces, and animation primitives for DotMates.",
      registryDependencies: Array.from(regDeps),
      dependencies: Array.from(deps),
      files,
      categories: ["dotmates"],
    });
  }

  return primitives;
}

export function generateRegistry() {
  if (!fs.existsSync(COMPONENTS_DIR)) {
    console.log("No content/components directory found.");
    return;
  }

  if (!fs.existsSync(REGISTRY_DIR)) {
    fs.mkdirSync(REGISTRY_DIR, { recursive: true });
  }

  const categories = getAllRegistryCategories();
  const registryBlockNames = getAllRegistryBlockNames(categories);

  const registryItems: RegistryItem[] = [];
  const emittedNames = new Set<string>();
  const coreFileSet = new Set<string>(DOTMATES_CORE_FILES);

  // Emit shared primitive items first
  for (const primitive of buildPrimitiveItems()) {
    emittedNames.add(primitive.name);
    registryItems.push(primitive);
    fs.writeFileSync(
      path.join(REGISTRY_DIR, `${primitive.name}.json`),
      JSON.stringify(primitive, null, 2),
      "utf-8",
    );
  }

  for (const category of categories) {
    const catDir = path.join(COMPONENTS_DIR, category);
    const files = fs
      .readdirSync(catDir)
      .filter((file) => file.endsWith(".tsx"))
      .sort();

    for (const file of files) {
      const fullPath = path.join(catDir, file);
      const content = fs.readFileSync(fullPath, "utf-8");
      const name = path.basename(file, ".tsx");
      emittedNames.add(name);

      const relativePath = `content/components/${category}/${file}`;
      const cleanedCode = cleanSourceCode(content);
      const { title, description } = extractMetadata(content, file, category);
      const { dependencies, registryDependencies } = extractDependencies(
        cleanedCode,
        registryBlockNames,
        { resolveInternalUrls: true, selfName: name },
      );

      const registryItem: RegistryItem = {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name,
        type: "registry:block",
        title,
        description,
        registryDependencies,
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

      const dotmatesCoreUrl = getRegistryItemUrl("dotmates-core");

      // Attach only non-core avatar files and depend on dotmates-core.json
      if (category === "dotmates" && fs.existsSync(DOTMATES_SRC_DIR)) {
        addUnique(registryItem.registryDependencies, dotmatesCoreUrl);

        if (name === "dotmates-collection") {
          const dotmateSrcFiles = fs
            .readdirSync(DOTMATES_SRC_DIR)
            .filter((df) => (df.endsWith(".tsx") || df.endsWith(".ts")) && !coreFileSet.has(df))
            .sort();

          for (const df of dotmateSrcFiles) {
            const dfPath = path.join(DOTMATES_SRC_DIR, df);
            const dfContent = fs.readFileSync(dfPath, "utf-8");
            const extra = extractDependencies(dfContent, registryBlockNames, {
              resolveInternalUrls: true,
            });
            for (const d of extra.dependencies) addUnique(registryItem.dependencies, d);
            for (const rd of extra.registryDependencies) {
              addUnique(registryItem.registryDependencies, rd);
            }

            registryItem.files.push({
              path: `src/components/dotmates/${df}`,
              type: "registry:component",
              target: `components/dotmates/${df}`,
              content: dfContent,
            });
          }
        } else if (name.startsWith("dotmate-")) {
          const avatarName = name.replace("dotmate-", "");
          const specificFile = `${avatarName}.tsx`;
          const specificPath = path.join(DOTMATES_SRC_DIR, specificFile);
          if (fs.existsSync(specificPath)) {
            const dfContent = fs.readFileSync(specificPath, "utf-8");
            const extra = extractDependencies(dfContent, registryBlockNames, {
              resolveInternalUrls: true,
            });
            for (const d of extra.dependencies) addUnique(registryItem.dependencies, d);

            registryItem.files.push({
              path: `src/components/dotmates/${specificFile}`,
              type: "registry:component",
              target: `components/dotmates/${specificFile}`,
              content: dfContent,
            });
          }
        }
      }

      // floating-chat-button uses only Bea (no barrel index.ts) + dotmates-core.json
      if (name === "floating-chat-button" && fs.existsSync(DOTMATES_SRC_DIR)) {
        const beaPath = path.join(DOTMATES_SRC_DIR, "bea.tsx");
        if (fs.existsSync(beaPath)) {
          addUnique(registryItem.registryDependencies, dotmatesCoreUrl);
          registryItem.files.push({
            path: "src/components/dotmates/bea.tsx",
            type: "registry:component",
            target: "components/dotmates/bea.tsx",
            content: fs.readFileSync(beaPath, "utf-8"),
          });
        }
      }

      registryItems.push(registryItem);

      fs.writeFileSync(
        path.join(REGISTRY_DIR, `${name}.json`),
        JSON.stringify(registryItem, null, 2),
        "utf-8",
      );
    }
  }

  // Remove obsolete JSON files
  const existingJsonFiles = fs.readdirSync(REGISTRY_DIR).filter((file) => file.endsWith(".json"));
  for (const jsonFile of existingJsonFiles) {
    if (jsonFile === "registry.json") continue;
    const blockName = path.basename(jsonFile, ".json");
    if (!emittedNames.has(blockName)) {
      console.log(`Cleaning obsolete registry file: ${jsonFile}`);
      fs.unlinkSync(path.join(REGISTRY_DIR, jsonFile));
    }
  }

  // Sort alphabetically and emit lightweight manifest (omit inline file content)
  registryItems.sort((a, b) => a.name.localeCompare(b.name));

  const manifestItems = registryItems.map((item) => ({
    $schema: item.$schema,
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    registryDependencies: item.registryDependencies,
    dependencies: item.dependencies,
    files: item.files.map(({ path: filePath, type, target }) => ({
      path: filePath,
      type,
      target,
    })),
    categories: item.categories,
  }));

  const registryManifest = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "unseen-ui",
    homepage: "https://unseen-ui.vercel.app",
    items: manifestItems,
  };

  fs.writeFileSync(REGISTRY_INDEX_FILE, JSON.stringify(registryManifest, null, 2), "utf-8");

  const blockCount = registryItems.filter((i) => i.type === "registry:block").length;
  const primitiveCount = registryItems.length - blockCount;
  console.log(
    `Generated registry for ${blockCount} blocks + ${primitiveCount} shared primitives in public/r/ and updated public/r/registry.json`,
  );
}

generateRegistry();
