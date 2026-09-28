<div align="center">
  <img src="public/favicon/apple-icon.png" width="76" height="76" alt="UnseenUI Logo" />

  # UnseenUI

  **Production-ready, accessible shadcn/ui block registry engineered for Next.js 16 (App Router) and React 19.**

  [![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.3-149eca?style=flat-square&logo=react)](https://react.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
  [![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Registry-black?style=flat-square&logo=shadcnui)](https://ui.shadcn.com/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

  [Explore Live Blocks](https://unseen-ui.vercel.app) • [Quick Start](#quick-start) • [Registry Configuration](#registry-configuration) • [Component Catalog](#component-catalog) • [Local Development](#local-development) • [Pipeline & Scripts](#pipeline-and-build-scripts)

</div>

---

![UnseenUI Preview](public/images/screen-shot-hero.png)

UnseenUI is an open-source shadcn/ui block registry inspired by blocks.so. It provides a single source of truth for production-ready, beautifully designed React 19 components and Next.js 16 App Router blocks that developers can inspect, preview live, and install directly into any application via the `shadcn` CLI.

## Quick Start

Install any block directly into your existing project using its full registry URL:

```bash
# Using pnpm
pnpm dlx shadcn@latest add https://unseen-ui.vercel.app/r/card-master.json

# Using npm
npx shadcn@latest add https://unseen-ui.vercel.app/r/card-master.json

# Using bun
bunx --bun shadcn@latest add https://unseen-ui.vercel.app/r/card-master.json
```

> [!TIP]
> You do not need to clone the repository to use UnseenUI blocks. The commands above fetch component code and automatically install required dependencies directly into your project.

## Registry Configuration

To install blocks using the `@unseen-ui` namespace instead of full URLs, register the source in your project's `components.json`:

```json
{
  "registries": {
    "@unseen-ui": "https://unseen-ui.vercel.app/r"
  }
}
```

Once configured, install any block by its identifier:

```bash
pnpm dlx shadcn@latest add @unseen-ui/card-master
```

## Technical Highlights

- **React 19 & Next.js 16 App Router**: Engineered for Server Components, Turbopack, and async request boundaries.
- **Tailwind CSS v4 Engine**: Built on `@tailwindcss/postcss` with native CSS theme variables and zero configuration overhead.
- **Architectural OKLCH Color Palette**: Curated Off White, Ivory, Nude, and Obsidian tones tuned for deep dark void contrast and luminous text.
- **Accessible Foundation**: Built on Radix UI primitives with full keyboard navigation, screen reader announcements, and focus ring management.
- **Zero-Runtime Code Highlighting**: Server-side Shiki syntax highlighting supporting dual light and dark themes.
- **Single Source of Truth**: All blocks are authored once in TypeScript and automatically generate registry manifests, block data caches, and LLM documentation.
- **Multi-Package Manager Support**: Formatted copy commands for pnpm, bun, npm, and yarn across all block previews.

## Component Catalog

UnseenUI includes 46 production-ready component blocks across 16 domains:

| Category | Blocks | Description |
|---|:---:|---|
| **Buttons** | 1 | Tactile button collection with aurora refractions, elevated insets, and wrap pills |
| **Card** | 8 | Spotlight cursor cards, inverted cards, stat metrics, hover cards, order receipts |
| **Chat** | 3 | AI assistant shells, prompt input bars, model reasoning selectors |
| **Dialog** | 1 | Video lightbox modal with fluid triggers |
| **FAQs** | 3 | Smooth collapsible accordion question sections |
| **Features** | 5 | Interactive feature grids, timelines, technology marquee carousels |
| **Forms** | 2 | Validated contact forms, multi-select primitives |
| **Header** | 4 | Floating dual-pill navbars, responsive headers, notification popovers |
| **Hero** | 1 | Typography hero banners with callout badges |
| **Login** | 4 | Glassmorphic authentication cards, email magic link inputs, gradient backdrops |
| **Not Found** | 4 | Minimal and interactive 404 error layouts with return navigation |
| **Pricing** | 3 | Tiered subscription pricing cards, annual billing toggles |
| **Sidebar** | 3 | Collapsible dashboard shell navigation and compact sidebars |
| **Table** | 1 | Data tables with sortable columns and pagination |
| **Team** | 1 | Member profile grid showcases |
| **Testimonials** | 2 | Social proof cards and testimonial review grids |

## Local Development

> [!IMPORTANT]
> UnseenUI strictly uses **pnpm** (version 9 or higher, tested with pnpm 12). Avoid using `npm` or `yarn` directly to prevent dependency resolution issues.

### 1. Clone the repository

```bash
git clone https://github.com/Achraftic/unseen-ui.git
cd unseen-ui
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Pipeline and Build Scripts

The registry pipeline automates synchronization between authored blocks, public registry items, block caches, and AI documentation:

```bash
# Generate public registry manifests (public/r/*.json)
pnpm run generate:registry

# Generate block metadata cache and component map (src/lib/blocks-data.json)
pnpm run generate:blocks

# Generate LLM context documentation (public/llms.txt and public/llms-full.txt)
pnpm run generate:llms

# Execute complete prebuild validation pipeline
pnpm run prebuild

# Strict TypeScript type check
pnpm tsc --noEmit

# Production build
pnpm build
```

> [!NOTE]
> Whenever you add, rename, or modify a block in `content/components/`, run `pnpm run generate:registry && pnpm run generate:blocks` to update the registry cache.

## Configuration & Customization

Project branding, domain URLs, repository links, and storage keys are centralized in `src/lib/constants.ts`. To adapt UnseenUI for your own registry, adjust the constants in that file:

- **`BRAND_NAME`**: Display name for the registry.
- **`DEFAULT_SITE_URL`**: Canonical site URL for registry distributions.
- **`CLI_PACKAGE_PREFIX`**: Registry namespace (e.g. `@unseen-ui`).
- **`GITHUB_REPO_URL`**: Target GitHub repository URL.
