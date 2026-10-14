import { generateBasicUsageCode } from "@/lib/block-usage";
import { SITE_URL } from "@/lib/constants";
import {
  type BlockData,
  getAllBlocks,
  getBlock,
  getBlocksByCategory,
  getCategories,
} from "@/lib/registry";
import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return SITE_URL.replace(/\/$/, "");
}

const text = (value: unknown) => ({
  content: [
    {
      type: "text" as const,
      text: typeof value === "string" ? value : JSON.stringify(value, null, 2),
    },
  ],
});

function getInstallCommand(
  pm: "pnpm" | "npm" | "bun" | "yarn",
  name: string,
  baseUrl: string,
) {
  const url = `${baseUrl}/r/${name}.json`;
  if (pm === "pnpm") return `pnpm dlx shadcn@latest add ${url}`;
  if (pm === "bun") return `bunx --bun shadcn@latest add ${url}`;
  if (pm === "yarn") return `yarn dlx shadcn@latest add ${url}`;
  return `npx shadcn@latest add ${url}`;
}

function findBlock(name: string): BlockData | undefined {
  const direct = getBlock(name);
  if (direct) return direct;

  const lower = name.toLowerCase().trim();
  return getAllBlocks().find((b) => b.name.toLowerCase() === lower);
}

function getSuggestions(query: string, limit = 5): string[] {
  const lower = query.toLowerCase().trim();
  return getAllBlocks()
    .filter(
      (b) =>
        b.name.toLowerCase().includes(lower) ||
        lower.includes(b.name.toLowerCase()) ||
        b.category.toLowerCase().includes(lower),
    )
    .slice(0, limit)
    .map((b) => b.name);
}

export function registerTools(server: McpServer) {
  // 1. List All Categories
  server.registerTool(
    "list_categories",
    {
      description:
        "List all component categories available in the UnseenUI registry with block counts and URLs",
      inputSchema: z.object({}),
    },
    async () => {
      const baseUrl = getBaseUrl();
      const categories = getCategories();

      return text({
        totalCategories: categories.length,
        categories: categories.map((cat) => ({
          name: cat.name,
          title: cat.title,
          blockCount: cat.count,
          blocks: cat.blocks,
          url: `${baseUrl}/${cat.name}`,
        })),
      });
    },
  );

  // 2. Get Blocks with Optional Category Filtering & Pagination
  server.registerTool(
    "get_blocks",
    {
      description:
        "Get UnseenUI component blocks with metadata, registry URLs, and dependencies. Does not include raw source code to preserve response limits.",
      inputSchema: z.object({
        category: z
          .string()
          .optional()
          .describe(
            "Optional category to filter by (e.g. 'forms', 'ai-elements', 'card', 'buttons', 'pricing', 'auth')",
          ),
        limit: z
          .number()
          .int()
          .positive()
          .max(100)
          .optional()
          .default(20)
          .describe("Maximum number of blocks to return (default 20, max 100)"),
        offset: z
          .number()
          .int()
          .min(0)
          .optional()
          .default(0)
          .describe("Offset index for pagination"),
      }),
    },
    async ({ category, limit = 20, offset = 0 }) => {
      const baseUrl = getBaseUrl();
      let blocks = getAllBlocks();

      if (category) {
        const catLower = category.toLowerCase().trim();
        const catBlocks = getBlocksByCategory(catLower);
        if (catBlocks.length === 0) {
          const validCategories = getCategories().map((c) => c.name);
          return text({
            error: `Category "${category}" not found.`,
            validCategories,
          });
        }
        blocks = catBlocks;
      }

      const paginated = blocks.slice(offset, offset + limit);

      return text({
        total: blocks.length,
        offset,
        limit,
        category: category || "all",
        blocks: paginated.map(
          ({
            name,
            title,
            description,
            category: cat,
            dependencies,
            registryDependencies,
          }) => ({
            name,
            title,
            description,
            category: cat,
            registryUrl: `${baseUrl}/r/${name}.json`,
            docsUrl: `${baseUrl}/${cat}/${name}`,
            dependencies,
            registryDependencies,
          }),
        ),
      });
    },
  );

  // 3. Search Blocks by Keyword, Use Case, or Component Name
  server.registerTool(
    "search_block",
    {
      description:
        "Search UnseenUI blocks by component name, title, description, category, or use case (e.g. 'form', 'login', 'multi select', 'pricing')",
      inputSchema: z.object({
        query: z
          .string()
          .optional()
          .describe("Search keyword, component name, or use case description"),
        name: z
          .string()
          .optional()
          .describe("Alias for query parameter"),
      }),
    },
    async ({ query, name }) => {
      const rawQuery = (query || name || "").trim();
      if (!rawQuery) {
        return text({
          error: "Please provide a search query or component name.",
          example: "search_block with query 'form' or 'login'",
        });
      }

      const baseUrl = getBaseUrl();
      const q = rawQuery.toLowerCase();
      const matches = getAllBlocks().filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.title.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.tags?.some((t) => t.toLowerCase().includes(q)),
      );

      if (matches.length === 0) {
        const suggestions = getSuggestions(rawQuery, 4);
        return text({
          message: `No blocks found matching "${rawQuery}".`,
          suggestions: suggestions.length > 0 ? suggestions : undefined,
          hint: "Try searching by category such as 'forms', 'card', 'auth', or 'buttons'.",
        });
      }

      return text({
        query: rawQuery,
        matchCount: matches.length,
        blocks: matches.map(
          ({
            name: n,
            title,
            description,
            category,
            dependencies,
            registryDependencies,
          }) => ({
            name: n,
            title,
            description,
            category,
            registryUrl: `${baseUrl}/r/${n}.json`,
            docsUrl: `${baseUrl}/${category}/${n}`,
            dependencies,
            registryDependencies,
          }),
        ),
      });
    },
  );

  // 4. Get CLI Install Command
  server.registerTool(
    "get_install_command",
    {
      description:
        "Get the exact shadcn CLI installation command and dependencies for an UnseenUI block",
      inputSchema: z.object({
        name: z
          .string()
          .describe("The name of the block (e.g. 'contact-form-01', 'prompt-input-01')"),
        packageManager: z
          .enum(["pnpm", "npm", "bun", "yarn"])
          .optional()
          .default("pnpm")
          .describe("Package manager (pnpm, npm, bun, or yarn). Defaults to pnpm."),
      }),
    },
    async ({ name, packageManager = "pnpm" }) => {
      const block = findBlock(name);
      if (!block) {
        const suggestions = getSuggestions(name);
        return text({
          error: `Block "${name}" not found in UnseenUI registry.`,
          suggestions: suggestions.length > 0 ? suggestions : undefined,
        });
      }

      const baseUrl = getBaseUrl();
      const command = getInstallCommand(packageManager, block.name, baseUrl);

      return text({
        block: block.name,
        command,
        packageManager,
        registryUrl: `${baseUrl}/r/${block.name}.json`,
        docsUrl: `${baseUrl}/${block.category}/${block.name}`,
        dependencies: block.dependencies,
        registryDependencies: block.registryDependencies,
      });
    },
  );

  // 5. Get Complete Block Source Code and Usage
  server.registerTool(
    "get_block",
    {
      description:
        "Get the complete metadata, dependencies, usage example, and full TypeScript source code of an UnseenUI block",
      inputSchema: z.object({
        name: z
          .string()
          .describe("The name of the block (e.g. 'contact-form-01', 'card-pricing-01')"),
      }),
    },
    async ({ name }) => {
      const block = findBlock(name);
      if (!block) {
        const suggestions = getSuggestions(name);
        return text({
          error: `Block "${name}" not found in UnseenUI registry.`,
          suggestions: suggestions.length > 0 ? suggestions : undefined,
          hint: "Use 'search_block' or 'get_blocks' to find valid component names.",
        });
      }

      const baseUrl = getBaseUrl();
      const usageSnippet = generateBasicUsageCode(block);

      return text({
        name: block.name,
        title: block.title,
        description: block.description,
        category: block.category,
        registryUrl: `${baseUrl}/r/${block.name}.json`,
        docsUrl: `${baseUrl}/${block.category}/${block.name}`,
        installCommand: getInstallCommand("pnpm", block.name, baseUrl),
        dependencies: block.dependencies,
        registryDependencies: block.registryDependencies,
        usage: usageSnippet,
        code: block.code,
      });
    },
  );
}
