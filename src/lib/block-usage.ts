import { BRAND_NAME, CLI_PACKAGE_PREFIX, SITE_URL } from "./constants";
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

/**
 * Generates the standardized LLM prompt for redirecting to ChatGPT, Claude, Cursor, and v0,
 * formatted with docs link, registry JSON URL, shadcn CLI install command, usage snippet, and library index.
 */
export function generateBlockLlmPrompt(
  block: {
    readonly name: string;
    readonly title: string;
    readonly code: string;
    readonly category?: string;
  },
  origin: string = SITE_URL,
): string {
  const { exportName, isDefaultExport } = getBlockExportInfo(block as unknown as BlockData);
  const category = block.category || "components";
  const docsUrl = `${origin}/${category}/${block.name}`;
  const registryJsonUrl = `${origin}/r/${block.name}.json`;
  const installCmd = `npx shadcn@latest add ${CLI_PACKAGE_PREFIX}/${block.name}`;
  const importLine = isDefaultExport
    ? `import ${exportName} from "@/components/${block.name}";`
    : `import { ${exportName} } from "@/components/${block.name}";`;

  const props = extractBlockProps(block.code).filter(
    (p) => p.name !== "className" && !p.name.startsWith("on") && !p.name.startsWith("ref"),
  );

  let componentJsx = `<${exportName} />`;
  if (props.length > 0) {
    const propLines = props
      .slice(0, 5)
      .map((p) => {
        if (p.type.includes("boolean")) return `    ${p.name}={true}`;
        if (p.type.includes("number")) return `    ${p.name}={10}`;
        if (p.type.includes("string")) return `    ${p.name}="${p.name}"`;
        if (p.type.includes("[]")) return `    ${p.name}={[]}`;
        return `    ${p.name}={/* ... */}`;
      })
      .join("\n");
    componentJsx = `<${exportName}\n${propLines}\n  />`;
  }

  const usageSnippet = `${importLine}

<div className="flex min-h-[400px] items-center justify-center p-6">
  ${componentJsx}
</div>`;

  return `Help me add the <${exportName} /> component from ${BRAND_NAME} to my project.

Variant: TS-TW (TypeScript, Tailwind)
Docs: ${docsUrl}
Component source + dependencies (JSON): ${registryJsonUrl}

Install it with:
${installCmd}

Use this configuration:
${usageSnippet}

Please fetch the registry JSON above for the exact source, install any listed dependencies, add the component to my project, and wire it into the right place.
If this is not the right component, the full library index is at ${origin}/llms.txt.`;
}

/**
 * Generates an LLM-optimized documentation markdown page for a single block.
 * Tailored for AI coding agents (Cursor, Claude, Copilot, ChatGPT).
 */
export function generateBlockPageAiPrompt(
  block: BlockData,
  origin: string = SITE_URL,
): string {
  const { exportName } = getBlockExportInfo(block);
  const cleanDesc = (block.description || "").replace(/—/g, " - ").trim();
  const installCmd = `npx shadcn@latest add ${CLI_PACKAGE_PREFIX}/${block.name}`;
  const docsUrl = `${origin}/${block.category}/${block.name}`;
  const registryJsonUrl = `${origin}/r/${block.name}.json`;
  const usageSnippet = generateBasicUsageCode(block);

  let text = `# ${block.title} (<${exportName} />)\n\n`;
  if (cleanDesc) {
    text += `> ${cleanDesc}\n\n`;
  }
  text += `- Category: ${block.category}\n`;
  text += `- Documentation: ${docsUrl}\n`;
  text += `- Registry JSON: ${registryJsonUrl}\n\n`;

  text += `## Installation\n\n`;
  text += `\`\`\`bash\n${installCmd}\n\`\`\`\n\n`;

  if (block.registryDependencies && block.registryDependencies.length > 0) {
    text += `## Registry Dependencies\n\n`;
    text += block.registryDependencies.map((dep) => `- ${dep}`).join("\n") + "\n\n";
  }

  if (block.dependencies && block.dependencies.length > 0) {
    text += `## Dependencies\n\n`;
    text += block.dependencies.map((dep) => `- ${dep}`).join("\n") + "\n\n";
  }

  text += `## Usage Example\n\n`;
  text += `\`\`\`tsx\n${usageSnippet.trim()}\n\`\`\`\n\n`;

  text += `## Component Source Code\n\n`;
  text += `\`\`\`tsx\n${block.code.trim()}\n\`\`\`\n`;

  return text;
}

