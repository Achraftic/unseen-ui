import fs from "node:fs";
import path from "node:path";
import { registryItemSchema, registrySchema } from "shadcn/schema";
import {
  COMPONENTS_DIR,
  FRAMEWORK_PACKAGES,
  IGNORED_DEPENDENCIES,
  REGISTRY_BASE_URL,
  REGISTRY_DIR,
  REGISTRY_INDEX_FILE,
  STANDARD_SHADCN_UI,
  extractImportSpecifiers,
  extractMetadata,
  getAllRegistryCategories,
  getPackageName,
  isExternalPackageSpecifier,
} from "./registry-utils";

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
  content?: string;
}

interface RegistryItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
  categories?: string[];
}

function getLocalItemName(dep: string): string | null {
  if (dep.startsWith(`${REGISTRY_BASE_URL}/`) && dep.endsWith(".json")) {
    return dep.slice(`${REGISTRY_BASE_URL}/`.length, -".json".length);
  }
  return null;
}

export function validateRegistry(): boolean {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!fs.existsSync(REGISTRY_DIR) || !fs.existsSync(REGISTRY_INDEX_FILE)) {
    console.error("Registry directory or registry.json not found. Run generate:registry first.");
    return false;
  }

  // 1. Validate registry.json against official shadcn schema
  const indexRaw = JSON.parse(fs.readFileSync(REGISTRY_INDEX_FILE, "utf-8"));
  const indexParsed = registrySchema.safeParse(indexRaw);
  if (!indexParsed.success) {
    errors.push(`registry.json failed shadcn/schema validation: ${indexParsed.error.message}`);
  }

  const jsonFiles = fs
    .readdirSync(REGISTRY_DIR)
    .filter((file) => file.endsWith(".json") && file !== "registry.json")
    .sort();

  const knownItems = new Set(jsonFiles.map((f) => path.basename(f, ".json")));
  const indexItemsByName = new Map<string, RegistryItem>();
  for (const item of (indexRaw.items ?? []) as RegistryItem[]) {
    indexItemsByName.set(item.name, item);
    if (!knownItems.has(item.name)) {
      errors.push(`registry.json lists "${item.name}" but public/r/${item.name}.json is missing.`);
    }
  }

  // 2. Validate every individual item JSON
  for (const file of jsonFiles) {
    const filePath = path.join(REGISTRY_DIR, file);
    const item = JSON.parse(fs.readFileSync(filePath, "utf-8")) as RegistryItem;
    const itemName = path.basename(file, ".json");

    if (item.name !== itemName) {
      errors.push(`${file}: item.name ("${item.name}") does not match filename "${itemName}".`);
    }

    const parsed = registryItemSchema.safeParse(item);
    if (!parsed.success) {
      errors.push(`${file}: failed shadcn/schema validation: ${parsed.error.message}`);
    }

    if (!indexItemsByName.has(itemName)) {
      errors.push(`${file}: missing from public/r/registry.json manifest.`);
    }

    // Check em dashes in title/description
    if (item.title?.includes("—") || item.description?.includes("—")) {
      errors.push(`${file}: contains em dash (—) in title or description.`);
    }

    // Check duplicate targets
    const targets = new Set<string>();
    const files = item.files ?? [];
    for (const f of files) {
      if (f.target) {
        if (targets.has(f.target)) {
          errors.push(`${file}: duplicate target path "${f.target}".`);
        }
        targets.add(f.target);
      }
    }

    const deps = new Set(item.dependencies ?? []);
    const regDeps = new Set(item.registryDependencies ?? []);
    const declaredLocalDeps = new Set<string>();

    // Check registryDependencies are either standard shadcn UI or valid local registry URLs
    for (const dep of regDeps) {
      const localName = getLocalItemName(dep);
      if (localName) {
        if (!knownItems.has(localName)) {
          errors.push(`${file}: registryDependency URL "${dep}" has no matching JSON file.`);
        }
        declaredLocalDeps.add(localName);
      } else if (!STANDARD_SHADCN_UI.has(dep)) {
        errors.push(
          `${file}: non-standard bare registryDependency "${dep}" (use official shadcn name or full registry URL).`,
        );
      }
    }

    // Check every import across all bundled files
    const bundledBasenames = new Set(
      files.map((f) => path.posix.basename(f.target ?? f.path).replace(/\.tsx?$/, "")),
    );
    const bundledTargetPaths = new Set(
      files.map((f) => (f.target ?? f.path).replace(/\.tsx?$/, "")),
    );

    for (const f of files) {
      const content = f.content ?? "";

      // Undefined / unbundled CSS classes check
      if (/\bshimmer\b/.test(content)) {
        warnings.push(`${file} (${f.target}): references .shimmer class.`);
      }
      if (/\btypeset(?:-chat|-scroll)?\b/.test(content)) {
        warnings.push(`${file} (${f.target}): references .typeset class.`);
      }
      if (/achraftichirra3@gmail\.com|\bAchraf\b/i.test(content)) {
        warnings.push(`${file} (${f.target}): contains personal author name/email.`);
      }

      for (const imp of extractImportSpecifiers(content)) {
        if (imp.startsWith("@/components/ui/")) {
          const rest = imp.slice("@/components/ui/".length);
          const uiName = rest.replace(/\.tsx?$/, "");
          if (rest.includes("/")) {
            errors.push(`${file} (${f.target}): unbundled custom UI subpath import "${imp}".`);
          } else if (!regDeps.has(uiName) && !declaredLocalDeps.has(uiName)) {
            errors.push(
              `${file} (${f.target}): imports "${imp}" but "${uiName}" is not in registryDependencies.`,
            );
          }
          continue;
        }

        if (imp.startsWith("@/hooks/")) {
          const hookName = imp.slice("@/hooks/".length).replace(/\.tsx?$/, "");
          if (!declaredLocalDeps.has(hookName) && !bundledTargetPaths.has(`hooks/${hookName}`)) {
            errors.push(
              `${file} (${f.target}): imports "${imp}" without bundling or declaring "${hookName}".`,
            );
          }
          continue;
        }

        if (imp.startsWith("@/components/dotmates")) {
          const sub = imp
            .slice("@/components/dotmates".length)
            .replace(/^\//, "")
            .replace(/\.tsx?$/, "");
          const targetKey = sub ? `components/dotmates/${sub}` : "components/dotmates/index";
          if (!bundledTargetPaths.has(targetKey)) {
            errors.push(
              `${file} (${f.target}): imports "${imp}" but "${targetKey}" is not bundled in files.`,
            );
          }
          continue;
        }

        if (imp.startsWith("@/") && imp !== "@/lib/utils") {
          errors.push(`${file} (${f.target}): undeclared local alias import "${imp}".`);
          continue;
        }

        if (imp.startsWith(".")) {
          const base = path.posix.basename(imp).replace(/\.tsx?$/, "");
          const isInBundle = bundledBasenames.has(base);
          const isInCoreDep =
            declaredLocalDeps.has("dotmates-core") &&
            ["avatar-base", "shapes", "types", "faces", "accessories", "animated-face"].includes(
              base,
            );
          const isInLocalDeps = declaredLocalDeps.has(base);

          if (!isInBundle && !isInCoreDep && !isInLocalDeps) {
            errors.push(
              `${file} (${f.target}): unresolved relative import "${imp}" (not bundled or in registryDependencies).`,
            );
          }
          continue;
        }

        if (isExternalPackageSpecifier(imp)) {
          const pkg = getPackageName(imp);
          if (!FRAMEWORK_PACKAGES.has(pkg) && !IGNORED_DEPENDENCIES.has(pkg) && !deps.has(pkg)) {
            errors.push(
              `${file} (${f.target}): imports "${imp}" but "${pkg}" is missing from dependencies.`,
            );
          }
        }
      }
    }
  }

  // 3. Warn on missing JSDoc @title / @description in content/components
  for (const category of getAllRegistryCategories()) {
    const catDir = path.join(COMPONENTS_DIR, category);
    for (const file of fs.readdirSync(catDir).filter((f) => f.endsWith(".tsx"))) {
      const src = fs.readFileSync(path.join(catDir, file), "utf-8");
      const meta = extractMetadata(src, file, category);
      if (!meta.hasTitleTag || !meta.hasDescriptionTag) {
        const missing = [
          !meta.hasTitleTag ? "@title" : null,
          !meta.hasDescriptionTag ? "@description" : null,
        ].filter(Boolean);
        warnings.push(
          `content/components/${category}/${file}: missing JSDoc ${missing.join(", ")}.`,
        );
      }
    }
  }

  const indexSizeKB = (fs.statSync(REGISTRY_INDEX_FILE).size / 1024).toFixed(1);
  console.log(
    `Validated ${jsonFiles.length} registry items (registry.json: ${indexSizeKB} KB) — ${errors.length} errors, ${warnings.length} warnings.`,
  );

  for (const w of warnings) {
    console.warn(`  [WARN] ${w}`);
  }
  for (const e of errors) {
    console.error(`  [ERROR] ${e}`);
  }

  return errors.length === 0;
}

if (!validateRegistry()) {
  process.exit(1);
}
