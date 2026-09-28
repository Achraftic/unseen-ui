# UnseenUI

Production-ready, accessible shadcn/ui block registry engineered for Next.js 16 (App Router) and React 19.

![UnseenUI Preview](public/images/screen-shot-hero.png)

UnseenUI provides a curated collection of copy-paste React 19 components and Next.js 16 App Router blocks. Developers can preview components live, inspect syntax-highlighted TypeScript source code, and install blocks directly into any application using the shadcn CLI.

Website: [https://unseenui.vercel.app](https://unseenui.vercel.app)

---

## Quick Start with shadcn CLI

Install any block directly into your existing project with one command:

```bash
# Using pnpm
pnpm dlx shadcn@latest add https://unseenui.vercel.app/r/card-master.json

# Using npm
npx shadcn@latest add https://unseenui.vercel.app/r/card-master.json

# Using bun
bunx --bun shadcn@latest add https://unseenui.vercel.app/r/card-master.json
```

Or configure the registry in your `components.json`:

```json
{
  "registries": {
    "@unseen-ui": "https://unseenui.vercel.app/r"
  }
}
```

Then install by name:

```bash
pnpm dlx shadcn@latest add @unseen-ui/card-master
```

---

## Technical Highlights

- **React 19 & Next.js 16 App Router**: Built entirely on modern Server Components, Turbopack, and asynchronous metadata.
- **Tailwind CSS v4 Engine**: Clean modern styling with CSS theme variables and zero configuration overhead.
- **Architectural OKLCH Color Palette**: Curated Off White, Ivory, Nude, and Obsidian tones engineered for deep dark mode void contrast and luminous text.
- **Accessible Primitives**: Built on Radix UI primitives with full keyboard navigation, screen reader announcements, and focus management.
- **Zero-Runtime Code Highlighting**: Server-side Shiki syntax highlighting supporting dual light and dark themes.
- **Unified Single Source of Truth**: All components are authored once in TypeScript and automatically generate registry manifests, block data caches, and LLM documentation.
- **Multi-Package Manager Support**: Instant clipboard copy formatted for pnpm, bun, yarn, or npm.

---

## Local Development

UnseenUI strictly uses **pnpm** (version 9 or higher).

### 1. Clone the repository

```bash
git clone https://github.com/Achraftic/unseen-ui.git
cd unseen-ui
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## Code Generation & Build Scripts

The registry pipeline provides automated scripts to keep public registry items, block caches, and AI documentation synchronized:

```bash
# Build public registry items (public/r/*.json)
pnpm run generate:registry

# Build block metadata cache (src/lib/blocks-data.json)
pnpm run generate:blocks

# Build LLM context documents (public/llms-full.txt)
pnpm run generate:llms

# Run all generator scripts and verify TypeScript
pnpm run prebuild
pnpm tsc --noEmit

# Production build
pnpm build
```

---

## Component Categories

UnseenUI includes 45+ production-ready component blocks across 16 domains:

- **Buttons**: Tactile button styles, aurora glow variants, and rainbow gradient triggers
- **Card**: Spotlight cursor cards, inverted cards, hover cards, analytical metric cards, and order receipts
- **Chat**: AI assistant workspace with model selection, reasoning toggle, and prompt input
- **Dialog**: Lightbox video modals and accessible confirmation dialogues
- **FAQs**: Accordion question sections with smooth height animations
- **Features**: Interactive feature grids, timelines, and technology marquees
- **Forms**: Validation-ready contact forms and multi-select input primitives
- **Header**: Responsive floating dual-pill headers and seamless navbars
- **Hero**: Visual hero banners with typography and badge callouts
- **Login**: Glassmorphic auth cards and email login flows
- **Not Found**: Distinctive 404 error screens with return navigation
- **Pricing**: Multi-tier subscription comparison tables and billing toggles
- **Sidebar**: Application dashboard shells and compact navigation sidebars
- **Table**: Data tables with sortable columns and pagination
- **Team**: Personnel grids and member showcases
- **Testimonials**: Social proof cards, user quote grids, and rating stars

---

## Configuration

Project branding, domain URLs, repository links, and storage keys are centralized in `src/lib/constants.ts`. To adapt the project for your own registry, adjust the values in that file.

---

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
