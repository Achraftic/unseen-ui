# UnseenUI

**UnseenUI** is a modern shadcn/ui-style block registry site inspired by blocks.so, providing production-ready UI blocks and components for Next.js applications.

## Features

- **shadcn/ui Registry Architecture**: Install blocks directly using `npx shadcn@latest add @unseen-ui/<block-name>` or custom registry URLs.
- **Single Source of Truth**: All components are authored in `content/components/<category>/<name>.tsx` and auto-generate their corresponding registry items in `public/r/<name>.json`.
- **Dynamic Homepage**: Skeleton gallery derived dynamically from registered block metadata.
- **Live React Previews**: Category pages and individual block pages render genuine live previews alongside Shiki syntax-highlighted code panels and one-click copy buttons.
- **Minimalist Neutral Design System**: High-contrast, clean typography powered by Next.js Inter font and light/dark theme support via `next-themes`.
- **Standalone Preview Route**: `/preview/[name]` for clean, chrome-less iframe integration and external tab previews.
- **Lightweight Prose Docs**: Minimal MDX pipeline for quick start, installation, and guides.

## Getting Started

### Installation

```bash
pnpm install
```

### Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Registry & Blocks Generation

```bash
# Generate public/r/<name>.json registry items
pnpm run generate:registry

# Generate aggregated blocks metadata and component map
pnpm run generate:blocks
```

### Production Build

```bash
pnpm build
pnpm start
```

## Structure

```
content/
  components/           # Single source of truth for all UI blocks
    login/
    card/
    stats/
    table/
    ...
  docs/                 # Genuine prose documentation (MDX)
public/
  r/                    # Generated shadcn registry items (JSON)
scripts/
  generate-registry.ts  # Registry generator script
  generate-blocks-data.ts # Block metadata generator script
src/
  app/
    (site)/             # Main site pages with header & footer
      page.tsx          # Homepage skeleton gallery
      [category]/       # Category pages & individual block pages
      docs/             # MDX prose documentation
    preview/[name]/     # Isolated chrome-less preview
  components/
    site/               # Documentation chrome UI
    skeletons/          # Category-specific wireframe skeletons
    ui/                 # Reusable shadcn/ui base primitives
```
