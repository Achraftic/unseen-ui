import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import blocksManifest from "../src/lib/blocks-data.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

interface BlockItem {
  name: string;
  title: string;
  category: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
}

function generateLlmsFull() {
  const blocks = Object.values(blocksManifest.blocks) as BlockItem[];

  let out = "# UnseenUI | Complete Blocks Reference\n\n";
  out += "> Open-source shadcn/ui block registry for Next.js 16 and React 19.\n\n";
  out += "Website: https://unseenui.vercel.app\n";
  out += "CLI Installation: npx shadcn@latest add @unseen-ui/<block-name>\n\n";
  out += `Total Blocks Available: ${blocks.length}\n\n`;
  out += "## All Component Blocks\n\n";

  for (const block of blocks) {
    const cleanDesc = block.description.replace(/—/g, " - ").replace(/\s+/g, " ").trim();
    out += `### ${block.title} (\`${block.name}\`)\n`;
    out += `- Category: ${block.category}\n`;
    out += `- Description: ${cleanDesc}\n`;
    out += `- Install Command: \`npx shadcn@latest add @unseen-ui/${block.name}\`\n`;
    out += `- URL: https://unseenui.vercel.app/${block.category}/${block.name}\n`;

    if (block.registryDependencies && block.registryDependencies.length > 0) {
      out += `- Registry Dependencies: ${block.registryDependencies.join(", ")}\n`;
    }
    if (block.dependencies && block.dependencies.length > 0) {
      out += `- Dependencies: ${block.dependencies.join(", ")}\n`;
    }
    out += "\n";
  }

  const outputPath = path.join(PUBLIC_DIR, "llms-full.txt");
  fs.writeFileSync(outputPath, out, "utf-8");
  console.log(`Generated ${outputPath} with ${blocks.length} blocks.`);
}

generateLlmsFull();
