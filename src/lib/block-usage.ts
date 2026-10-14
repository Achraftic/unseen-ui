import type { BlockData } from "./registry";

export interface BlockExportInfo {
  exportName: string;
  isDefaultExport: boolean;
}

export interface ComponentPropItem {
  name: string;
  type: string;
  optional: boolean;
}

/**
 * Extracts or deduces the exact component export name and export style (default vs named).
 */
export function getBlockExportInfo(block: BlockData): BlockExportInfo {
  if (block.exportName) {
    return {
      exportName: block.exportName,
      isDefaultExport: block.isDefaultExport ?? true,
    };
  }

  const content = block.code || "";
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

  const pascal = block.name
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");

  return { exportName: pascal, isDefaultExport: true };
}

/**
 * Generates the clean import statement for this block.
 */
export function getImportStatement(block: BlockData): string {
  const { exportName, isDefaultExport } = getBlockExportInfo(block);
  if (isDefaultExport) {
    return `import ${exportName} from "@/components/${block.name}";`;
  }
  return `import { ${exportName} } from "@/components/${block.name}";`;
}

/**
 * Generates a standard Next.js / React page calling this component.
 */
export function generateBasicUsageCode(block: BlockData): string {
  const { exportName, isDefaultExport } = getBlockExportInfo(block);
  const importLine = isDefaultExport
    ? `import ${exportName} from "@/components/${block.name}";`
    : `import { ${exportName} } from "@/components/${block.name}";`;

  return `${importLine}

export default function Example() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <${exportName} />
    </div>
  );
}`;
}

/**
 * Extracts props interface definitions from the block's code, if present.
 */
export function extractBlockProps(code: string): ComponentPropItem[] {
  const ifaceMatch =
    code.match(/export\s+interface\s+[A-Za-z0-9_]+Props\s*\{([\s\S]*?)\}/) ||
    code.match(/interface\s+[A-Za-z0-9_]+Props\s*\{([\s\S]*?)\}/);

  if (!ifaceMatch) return [];

  const lines = ifaceMatch[1].split("\n");
  const props: ComponentPropItem[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (
      !trimmed ||
      trimmed.startsWith("//") ||
      trimmed.startsWith("/*") ||
      trimmed.startsWith("*")
    ) {
      continue;
    }

    const propMatch = trimmed.match(/^([A-Za-z0-9_]+)(\??)\s*:\s*(.+?);?$/);
    if (propMatch) {
      props.push({
        name: propMatch[1],
        optional: propMatch[2] === "?",
        type: propMatch[3].replace(/;$/, "").trim(),
      });
    }
  }

  return props;
}
