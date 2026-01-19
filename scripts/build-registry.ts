
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOMAIN = process.env.DOMAIN || "http://localhost:3000";
const REGISTRY_PATH = path.join(__dirname, "../registry.json");
const UI_PATH = path.join(__dirname, "../src/components/ui");
const SECTIONS_PATH = path.join(__dirname, "../src/components/sections");

// Map commonly used imports to external dependencies
const DEPENDENCY_MAP: Record<string, string> = {
  "framer-motion": "framer-motion",
  "clsx": "clsx",
  "tailwind-variants": "tailwind-variants",
  "lucide-react": "lucide-react",
  "date-fns": "date-fns",
  "cmdk": "cmdk",
};

interface RegistryItem {
  name: string;
  type: "registry:ui" | "registry:block" | "registry:component";
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: { path: string; type: string }[];
}

function extractMetadata(content: string, filename: string) {
  // 1. Try to parse JSDoc: /** @name "..." @description "..." */
  const jsDocMatch = content.match(/\/\*\*([\s\S]*?)\*\//);
  const metadata: any = {};

  if (jsDocMatch) {
    const doc = jsDocMatch[1];
    const nameMatch = doc.match(/@name\s+"([^"]+)"/);
    const titleMatch = doc.match(/@title\s+"([^"]+)"/);
    const descMatch = doc.match(/@description\s+"([^"]+)"/);
    
    if (nameMatch) metadata.name = nameMatch[1];
    if (titleMatch) metadata.title = titleMatch[1];
    if (descMatch) metadata.description = descMatch[1];
  }

  // Fallback defaults
  const basename = path.basename(filename, path.extname(filename));
  if (!metadata.name) metadata.name = basename;
  if (!metadata.title) {
     // kebab-case to Title Case
     metadata.title = basename
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
  }
  if (!metadata.description) metadata.description = `The ${metadata.title} component.`;

  return metadata;
}

function extractDependencies(content: string) {
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  // Regex to find imports
  const importRegex = /import\s+.*?from\s+["'](.*?)["']/g;
  let match;

  while ((match = importRegex.exec(content)) !== null) {
      const importPath = match[1];

      // Check for external dependencies
      if (DEPENDENCY_MAP[importPath]) {
          dependencies.add(DEPENDENCY_MAP[importPath]);
          continue;
      }
      
      // Check for other potential external deps (simple heuristic: starts with @ or letter, no / unless @org/pkg)
       if (!importPath.startsWith(".") && !importPath.startsWith("@/")) {
           // Skip next/ react/ etc for now unless we want to be strict
            if(importPath.startsWith("next") || importPath.startsWith("react")) continue;
            // dependencies.add(importPath); // Be careful adding everything
       }

      // Check for registry dependencies (e.g. "@/components/ui/button")
      if (importPath.startsWith("@/components/ui/")) {
          const componentName = path.basename(importPath); // button from .../button
           // Avoid self-reference
          if (componentName) registryDependencies.add(componentName);
      }
  }
  
  // Custom check: clsx and tailwind-merge are often used in 'cn' but might not be direct imports if using utility file
  if (content.includes("cn(")) {
      dependencies.add("clsx");
      dependencies.add("tailwind-merge");
  }

  return {
    dependencies: Array.from(dependencies),
    registryDependencies: Array.from(registryDependencies)
  };
}

function scanDirectory(dir: string, type: "registry:ui" | "registry:block"): RegistryItem[] {
  if (!fs.existsSync(dir)) return [];
  
  const items: RegistryItem[] = [];
  const files = fs.readdirSync(dir);

  for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
          // Handle directories (like component folders)
          // For now, let's assume if it's a folder, we look for an index.tsx or the main component file inside?
          // Or recursively scan? 
          // Current registry.json has some folders like "login", "card".
          // Let's recurse or verify if the folder IS the component (blocks often are)
          
          // Strategy: Treat the folder as a component if it contains typical component files
          // simple recursion for now to flatten
           items.push(...scanDirectory(fullPath, type));
           continue;
      }

      if (!file.endsWith(".tsx")) continue;

      const content = fs.readFileSync(fullPath, "utf-8");
      const relativePath = path.relative(path.join(__dirname, "../"), fullPath).replace(/\\/g, "/");
      
      const { name, title, description } = extractMetadata(content, file);
      const { dependencies, registryDependencies } = extractDependencies(content);
      
      // Remove self from registryDependencies
      const selfIndex = registryDependencies.indexOf(name);
      if (selfIndex > -1) registryDependencies.splice(selfIndex, 1);

      items.push({
          name,
          type,
          title,
          description,
          dependencies,
          registryDependencies,
          files: [{
              path: relativePath,
              type: "registry:component"
          }]
      });
  }
  return items;
}

function build() {
    console.log("Building registry...");
    
    // Scan UI components
    const uiItems = scanDirectory(UI_PATH, "registry:ui");
    
    // Scan Sections/Blocks
    const blockItems = scanDirectory(SECTIONS_PATH, "registry:block");
    
    const registry = {
        "$schema": "https://ui.shadcn.com/schema/registry.json",
        "name": "shadow-ui",
        "homepage": DOMAIN,
        "items": [...uiItems, ...blockItems]
    };

    fs.writeFileSync(REGISTRY_PATH, JSON.stringify(registry, null, 2));
    console.log(`Registry built with ${registry.items.length} items.`);
}

build();
