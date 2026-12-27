import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REGISTRY_BASE_URL } from "../src/lib/constants";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.join(__dirname, "..");
export const COMPONENTS_DIR = path.join(ROOT_DIR, "content/components");
export const REGISTRY_DIR = path.join(ROOT_DIR, "public/r");
export const REGISTRY_INDEX_FILE = path.join(REGISTRY_DIR, "registry.json");
export const DOTMATES_SRC_DIR = path.join(ROOT_DIR, "src/components/dotmates");
export const UI_SRC_DIR = path.join(ROOT_DIR, "src/components/ui");
export const HOOKS_SRC_DIR = path.join(ROOT_DIR, "src/hooks");

export { REGISTRY_BASE_URL };

// Dependencies already present in standard initialized shadcn/ui + Next.js projects
export const IGNORED_DEPENDENCIES = new Set(["clsx", "tailwind-merge", "lucide-react"]);
export const FRAMEWORK_PACKAGES = new Set(["react", "react-dom", "next"]);

// Shared DotMates runtime primitives emitted once as `dotmates-core.json`
export const DOTMATES_CORE_FILES = [
  "avatar-base.tsx",
  "shapes.ts",
  "types.ts",
  "faces.tsx",
  "accessories.tsx",
  "animated-face.tsx",
] as const;

// Custom UI primitives shipped by UnseenUI (not in the official shadcn registry)
export const CUSTOM_UI_ITEMS = new Set(["message-scroller"]);

// Custom hooks shipped by UnseenUI
export const CUSTOM_HOOK_ITEMS = new Set(["use-mobile"]);

// Standard official shadcn/ui registry items
export const STANDARD_SHADCN_UI = new Set([
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "avatar",
  "badge",
  "breadcrumb",
  "button",
  "button-group",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "dialog",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "form",
  "hover-card",
  "input",
  "input-group",
  "input-otp",
  "item",
  "kbd",
  "label",
  "menubar",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toast",
  "toggle",
  "toggle-group",
  "tooltip",
]);

let cachedWorkspaceDeps: Set<string> | null = null;

export function loadWorkspaceDependencies(): Set<string> {
  if (cachedWorkspaceDeps) return cachedWorkspaceDeps;
  const pkgJsonPath = path.join(ROOT_DIR, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8")) as {
    dependencies?: Record<string, string>;
  };
  cachedWorkspaceDeps = new Set(Object.keys(pkg.dependencies ?? {}));
  return cachedWorkspaceDeps;
}

export function getPackageName(specifier: string): string {
  if (specifier.startsWith("@")) {
    return specifier.split("/").slice(0, 2).join("/");
  }
  return specifier.split("/")[0];
}

export function getRegistryItemUrl(name: string): string {
  return `${REGISTRY_BASE_URL}/${name}.json`;
}

export function isExternalPackageSpecifier(specifier: string): boolean {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("@/") ||
    specifier.startsWith("@content/") ||
    specifier.startsWith("node:") ||
    specifier.startsWith("http://") ||
    specifier.startsWith("https://")
  ) {
    return false;
  }
  return true;
}

/**
 * Replaces JS/TS line and block comments with whitespace while preserving string literals.
 */
export function stripCommentsKeepStrings(source: string): string {
  let out = "";
  let i = 0;
  const len = source.length;

  while (i < len) {
    const ch = source[i];
    const next = source[i + 1];

    // String literals (single, double, template)
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      out += ch;
      i++;
      while (i < len) {
        const c = source[i];
        out += c;
        if (c === "\\" && i + 1 < len) {
          out += source[i + 1];
          i += 2;
          continue;
        }
        i++;
        if (c === quote) break;
      }
      continue;
    }

    // Line comment
    if (ch === "/" && next === "/") {
      i += 2;
      while (i < len && source[i] !== "\n") i++;
      continue;
    }

    // Block comment
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
        if (source[i] === "\n") out += "\n";
        i++;
      }
      i += 2;
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

/**
 * Extracts all import/export module specifiers from TypeScript/TSX source code.
 */
export function extractImportSpecifiers(source: string): string[] {
  const code = stripCommentsKeepStrings(source);
  const specifiers = new Set<string>();

  const patterns = [
    /\bimport\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g,
    /\bexport\s+(?:type\s+)?(?:\*|\{[^}]*\})\s+from\s+["']([^"']+)["']/g,
    /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
  ];

  for (const regex of patterns) {
    let match: RegExpExecArray | null = regex.exec(code);
    while (match !== null) {
      specifiers.add(match[1]);
      match = regex.exec(code);
    }
  }

  return Array.from(specifiers);
}

/**
 * Removes standalone demo/preview function declarations using balanced-brace matching.
 */
function stripMatchingFunctions(source: string, pattern: RegExp): string {
  let result = source;
  let match = pattern.exec(result);

  while (match !== null) {
    const startIdx = match.index;
    const openBraceIdx = result.indexOf("{", startIdx + match[0].length - 1);
    if (openBraceIdx === -1) break;

    let depth = 0;
    let i = openBraceIdx;
    let inString: string | null = null;

    while (i < result.length) {
      const c = result[i];
      const next = result[i + 1];

      if (inString) {
        if (c === "\\") {
          i += 2;
          continue;
        }
        if (c === inString) inString = null;
        i++;
        continue;
      }

      if (c === '"' || c === "'" || c === "`") {
        inString = c;
        i++;
        continue;
      }

      if (c === "/" && next === "/") {
        i += 2;
        while (i < result.length && result[i] !== "\n") i++;
        continue;
      }

      if (c === "/" && next === "*") {
        i += 2;
        while (i < result.length && !(result[i] === "*" && result[i + 1] === "/")) i++;
        i += 2;
        continue;
      }

      if (c === "{") depth++;
      else if (c === "}") {
        depth--;
        if (depth === 0) {
          let endIdx = i + 1;
          while (endIdx < result.length && (result[endIdx] === "\r" || result[endIdx] === "\n")) {
            endIdx++;
          }
          result = result.slice(0, startIdx) + result.slice(endIdx);
          pattern.lastIndex = startIdx;
          break;
        }
      }
      i++;
    }

    if (depth !== 0) break;
    match = pattern.exec(result);
  }

  return result;
}

export function cleanSourceCode(content: string): string {
  let cleaned = content.replace(/\/\*\*[\s\S]*?@title[\s\S]*?\*\/\r?\n?/, "").trimStart();

  // Strip standalone demo/example exports: *Sizes, *WithIcon, *Preview
  cleaned = stripMatchingFunctions(
    cleaned,
    /export\s+(?:default\s+)?function\s+[A-Za-z0-9_]*(?:Sizes|WithIcon|Preview)\s*\([^)]*\)\s*\{/g,
  );

  return cleaned.trim();
}

export interface ExtractedMetadata {
  title: string;
  description: string;
  tags: string[];
  isNew: boolean;
  hasTitleTag: boolean;
  hasDescriptionTag: boolean;
}

function readJsDocTag(doc: string, tagName: string): string | undefined {
  const quoted = doc.match(new RegExp(`@${tagName}\\s+"([^"]+)"`));
  if (quoted) return quoted[1].trim();

  const unquoted = doc.match(new RegExp(`@${tagName}\\s+([^\\r\\n*]+)`));
  if (unquoted) return unquoted[1].trim();

  return undefined;
}

export function extractMetadata(
  content: string,
  filename: string,
  category: string,
): ExtractedMetadata {
  const baseName = path.basename(filename, path.extname(filename));
  const jsDocMatch = content.match(/\/\*\*([\s\S]*?@title[\s\S]*?)\*\//);

  let title: string | undefined;
  let description: string | undefined;
  let tags: string[] = [];
  let isNew = false;

  if (jsDocMatch) {
    const doc = jsDocMatch[1];
    title = readJsDocTag(doc, "title");
    description = readJsDocTag(doc, "description");

    const tagsMatch = doc.match(/@tags\s+([^\r\n*]+)/);
    if (tagsMatch) {
      tags = tagsMatch[1]
        .replace(/"/g, "")
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
    }

    if (/@(?:new|isNew)\b/i.test(doc)) {
      isNew = true;
    }
  }

  const hasTitleTag = Boolean(title);
  const hasDescriptionTag = Boolean(description);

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
    const tokens = baseName.split("-").filter((t) => !/^\d+$/.test(t));
    tags = Array.from(new Set([category.toLowerCase(), ...tokens]));
  }

  return { title, description, tags, isNew, hasTitleTag, hasDescriptionTag };
}

export function extractExportInfo(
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

export interface ExtractDepsOptions {
  /** Emit full registry URLs for internal blocks and custom primitives. */
  resolveInternalUrls?: boolean;
  /** Exclude a block's own name from its registryDependencies. */
  selfName?: string;
}

export function extractDependencies(
  content: string,
  registryBlockNames: Set<string>,
  options: ExtractDepsOptions = {},
): { dependencies: string[]; registryDependencies: string[] } {
  const { resolveInternalUrls = false, selfName } = options;
  const workspaceDeps = loadWorkspaceDependencies();
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  const toRegDep = (name: string, isCustom: boolean) => {
    if (name === selfName) return;
    registryDependencies.add(isCustom && resolveInternalUrls ? getRegistryItemUrl(name) : name);
  };

  for (const importPath of extractImportSpecifiers(content)) {
    if (importPath.startsWith("@/components/ui/")) {
      const rest = importPath.slice("@/components/ui/".length);
      if (!rest.includes("/")) {
        const uiName = rest.replace(/\.tsx?$/, "");
        if (uiName) {
          toRegDep(uiName, CUSTOM_UI_ITEMS.has(uiName));
        }
      }
      continue;
    }

    if (importPath.startsWith("@/hooks/")) {
      const hookName = importPath.slice("@/hooks/".length).replace(/\.tsx?$/, "");
      if (CUSTOM_HOOK_ITEMS.has(hookName)) {
        toRegDep(hookName, true);
      }
      continue;
    }

    if (importPath.startsWith("./")) {
      const blockName = path.basename(importPath).replace(/\.tsx?$/, "");
      if (registryBlockNames.has(blockName)) {
        toRegDep(blockName, true);
      }
      continue;
    }

    if (isExternalPackageSpecifier(importPath)) {
      const pkg = getPackageName(importPath);
      if (
        !FRAMEWORK_PACKAGES.has(pkg) &&
        !IGNORED_DEPENDENCIES.has(pkg) &&
        workspaceDeps.has(pkg)
      ) {
        dependencies.add(pkg);
      }
    }
  }

  return {
    dependencies: Array.from(dependencies),
    registryDependencies: Array.from(registryDependencies),
  };
}

export function getAllRegistryCategories(): string[] {
  if (!fs.existsSync(COMPONENTS_DIR)) return [];
  return fs
    .readdirSync(COMPONENTS_DIR)
    .filter((item) => fs.statSync(path.join(COMPONENTS_DIR, item)).isDirectory())
    .sort();
}

export function getAllRegistryBlockNames(categories: string[]): Set<string> {
  return new Set(
    categories.flatMap((category) =>
      fs
        .readdirSync(path.join(COMPONENTS_DIR, category))
        .filter((file) => file.endsWith(".tsx"))
        .map((file) => path.basename(file, ".tsx")),
    ),
  );
}
