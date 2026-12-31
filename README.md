<div align="center">
  <a href="https://unseen-ui.vercel.app">
    <img src="public/favicon/apple-icon.png" width="72" height="72" alt="UnseenUI Logo" />
  </a>

  <h1>UnseenUI</h1>

  <p>
    <strong>Things I designed when standard UI felt flat.</strong><br />
    88 open-source, tactile component blocks for React 19, Next.js 16, and Tailwind CSS v4.
  </p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.5-27272a?style=flat-square&labelColor=18181b&logo=next.js&logoColor=white" alt="Next.js 16.5" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.3-27272a?style=flat-square&labelColor=18181b&logo=react&logoColor=61dafb" alt="React 19.3" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4.3-27272a?style=flat-square&labelColor=18181b&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS v4.3" /></a>
    <a href="https://ui.shadcn.com/"><img src="https://img.shields.io/badge/shadcn%2Fui-Registry-27272a?style=flat-square&labelColor=18181b&logo=shadcnui&logoColor=white" alt="shadcn/ui Registry" /></a>
    <a href="https://github.com/Achraftic/unseen-ui/stargazers"><img src="https://img.shields.io/github/stars/Achraftic/unseen-ui?style=flat-square&labelColor=18181b&color=27272a" alt="GitHub stars" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-27272a?style=flat-square&labelColor=18181b" alt="MIT License" /></a>
  </p>

  <p>
    <a href="https://unseen-ui.vercel.app">Browse blocks</a> ·
    <a href="https://unseen-ui.vercel.app/docs">Docs</a> ·
    <a href="https://unseen-ui.vercel.app/dotmates">DotMates</a> ·
    <a href="https://unseen-ui.vercel.app/templates">Templates</a> ·
    <a href="https://unseen-ui.vercel.app/docs/mcp">MCP</a> ·
    <a href="https://unseen-ui.vercel.app/changelog">Changelog</a>
  </p>
</div>

<br />

<a href="https://unseen-ui.vercel.app">
  <img src="public/images/portfolio-frame.png" alt="UnseenUI: Production-ready shadcn/ui block registry for React 19 and Next.js 16" width="100%" />
</a>

---

UnseenUI is not an npm package. It is a [shadcn/ui](https://ui.shadcn.com) registry that copies clean, self-contained TypeScript source straight into your repository, so you own every line and can reshape it without fighting library overrides.

## Install

Install any block directly with the `shadcn` CLI. No extra config required:

```bash
pnpm dlx shadcn@latest add https://unseen-ui.vercel.app/r/ai-model-selector.json
```

Or register the `@unseen-ui` namespace once in `components.json`:

```json
{
  "registries": {
    "@unseen-ui": "https://unseen-ui.vercel.app/r/{name}.json"
  }
}
```

Then install blocks by name with any package manager:

```bash
pnpm dlx shadcn@latest add @unseen-ui/ai-model-selector
npx shadcn@latest add @unseen-ui/ai-model-selector
bunx --bun shadcn@latest add @unseen-ui/ai-model-selector
```

### Usage

Once added, import the block directly from your components directory:

```tsx
import { AiModelSelector } from "@/components/ai-model-selector";

export function PromptToolbar() {
  return <AiModelSelector showEffort side="top" align="end" />;
}
```

## Why UnseenUI

- **Open code, zero lock-in**: Every block lives inside your codebase with full TypeScript types and no wrapper runtime.
- **Built for real viewports**: Preview blocks across live responsive breakpoints with optional interaction sound cues before installing.
- **Achromatic OKLCH tokens**: Pure neutral surfaces (Chroma = 0) tuned for calm light mode paper and elevated dark mode graphite.
- **Accessible by default**: Composed on [Radix UI](https://www.radix-ui.com) primitives with keyboard navigation, screen reader support, and clean focus states.
- **AI native**: Ships with a remote MCP server plus machine-readable [`llms.txt`](https://unseen-ui.vercel.app/llms.txt) and [`llms-full.txt`](https://unseen-ui.vercel.app/llms-full.txt) catalogs.

## Component catalog

**88 production-ready blocks across 17 categories.** Click any category to preview live and copy source or CLI commands.

| Category                                                      | Blocks | What is inside                                                                                                |
| :------------------------------------------------------------ | :----: | :------------------------------------------------------------------------------------------------------------ |
| **[AI Elements](https://unseen-ui.vercel.app/ai-elements)**   |   12   | Chat threads, workspaces, model selectors, reasoning inspector, diff stream, citation popovers, prompt tools  |
| **[Auth](https://unseen-ui.vercel.app/auth)**                 |   4    | Frosted glass auth shell, gradient login, split view login, password recovery                                 |
| **[Buttons](https://unseen-ui.vercel.app/buttons)**           |   13   | Ambient radiant, aurora beam, blurred triangles, solar beam, frosted glass, grayless, social auth, wrap pills |
| **[Card](https://unseen-ui.vercel.app/card)**                 |   11   | Article, inverted corner, job, MasterCard limit, order receipt, social profile, spotlight, image folder, stat |
| **[Dialog](https://unseen-ui.vercel.app/dialog)**             |   1    | Video lightbox modal with fluid triggers                                                                      |
| **[DotMates](https://unseen-ui.vercel.app/dotmates)**         |   11   | Expressive SVG character avatars, interactive expression studio, 10 standalone character blocks               |
| **[FAQs](https://unseen-ui.vercel.app/faqs)**                 |   3    | Smooth accordion, split grid, and editorial split FAQ sections                                                |
| **[Features](https://unseen-ui.vercel.app/features)**         |   4    | Career timeline, 4-column feature grid, glow feature grid, dual-row tech marquee                              |
| **[Footer](https://unseen-ui.vercel.app/footer)**             |   2    | Editorial portfolio footer and oversized typographic studio footer                                            |
| **[Forms](https://unseen-ui.vercel.app/forms)**               |   6    | Contact inquiry, developer profile, job onboarding wizard, OTP verification, password strength, project brief |
| **[Header](https://unseen-ui.vercel.app/header)**             |   5    | Animated pill, dual-capsule, and floating pill headers, notification center, unified Cmd+K navbar             |
| **[Hero](https://unseen-ui.vercel.app/hero)**                 |   1    | SaaS hero banner with pill badges and dual CTAs                                                               |
| **[Not Found](https://unseen-ui.vercel.app/not-found)**       |   4    | Dashboard, outlined, sky glow, and slanted 404 layouts                                                        |
| **[Pricing](https://unseen-ui.vercel.app/pricing)**           |   4    | Capsule tier, hardware package, SaaS, and subscription pricing cards                                          |
| **[Sidebar](https://unseen-ui.vercel.app/sidebar)**           |   2    | Complete admin dashboard layout and collapsible icon-rail app sidebar                                         |
| **[Table](https://unseen-ui.vercel.app/table)**               |   2    | CRM and product inventory datagrids powered by TanStack Table                                                 |
| **[Testimonials](https://unseen-ui.vercel.app/testimonials)** |   3    | Editorial spotlight carousel, 3-column grid, and masonry testimonial layouts                                  |

Looking for full-page compositions? Explore [Templates](https://unseen-ui.vercel.app/templates).

## DotMates

**[DotMates](https://unseen-ui.vercel.app/dotmates)** is a collection of parametric, zero-dependency SVG character avatars built for React 19 apps, avatar stacks, and presence indicators.

- Install the interactive studio (`dotmates-collection`) to tune eyes, mouth, scale, and palette with live JSX export.
- Or pull individual characters on demand: `pip`, `bea`, `juno`, `kai`, `lio`, `moss`, `nova`, `otto`, `rex`, and `zuri`.

```bash
pnpm dlx shadcn@latest add @unseen-ui/dotmates-collection
pnpm dlx shadcn@latest add @unseen-ui/dotmate-pip
```

## For AI agents

Connect Cursor, Windsurf, VS Code (Cline / Roo Code), Claude Desktop, or Claude Code directly to the UnseenUI registry over the **Model Context Protocol (MCP)**:

- **MCP endpoint**: `https://unseen-ui.vercel.app/api/mcp`
- **Tools**: `list_categories`, `get_blocks`, `search_block`, `get_install_command`, `get_block`
- **LLM index**: [`/llms.txt`](https://unseen-ui.vercel.app/llms.txt) and [`/llms-full.txt`](https://unseen-ui.vercel.app/llms-full.txt)

```bash
# Claude Code CLI
claude mcp add unseen-ui https://unseen-ui.vercel.app/api/mcp
```

Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "unseen-ui": {
      "url": "https://unseen-ui.vercel.app/api/mcp"
    }
  }
}
```

Full setup instructions for every editor live at [unseen-ui.vercel.app/docs/mcp](https://unseen-ui.vercel.app/docs/mcp).

## Local development

Requires **Node.js >= 26.0.0** and **pnpm >= 12.0.0** (`pnpm@12.4.2`). A `preinstall` hook enforces pnpm.

```bash
git clone https://github.com/Achraftic/unseen-ui.git
cd unseen-ui
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

<details>
<summary><strong>Registry pipeline, scripts, and customization</strong></summary>

Whenever you add, rename, or edit a block inside `content/components/`, regenerate the registry manifests and block cache before building:

```bash
pnpm run generate:registry   # Build public/r/*.json manifests
pnpm run validate:registry   # Validate generated registry output
pnpm run generate:blocks     # Build src/lib/blocks-data.json and component map
pnpm run generate:llms       # Build public/llms.txt and public/llms-full.txt
pnpm run prebuild            # Run all four steps above
pnpm run check               # Lint, format, and check with Biome
pnpm run dry:check           # Check duplicate code with jscpd
pnpm tsc --noEmit            # Strict TypeScript check
pnpm build                   # Production build
```

Branding, URLs, registry namespace, and storage keys are centralized in [`src/lib/constants.ts`](src/lib/constants.ts):

- `BRAND_NAME` / `BRAND_TAGLINE`: Display identity for the registry.
- `DEFAULT_SITE_URL`: Canonical site URL for distribution endpoints.
- `CLI_PACKAGE_PREFIX`: Registry namespace (`@unseen-ui`).
- `GITHUB_REPO_URL`: Repository URL used across site chrome and metadata.

</details>

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) for architecture conventions, design tokens, and pull request guidelines.

## Built with

- [Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) · [Radix UI](https://www.radix-ui.com) · [Motion](https://motion.dev)
- [Shiki](https://shiki.style) · [TanStack Table](https://tanstack.com/table) · [Lucide](https://lucide.dev)

## License

[MIT](LICENSE) © 2025 [Achraf Tichirra](https://github.com/Achraftic).
