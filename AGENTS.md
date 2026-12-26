# AGENTS.md | Developer & AI Agent Guidelines for UnseenUI

Welcome to **UnseenUI**. This document contains essential architectural rules, design standards, and development conventions for any AI coding assistant or human engineer working on this codebase.

---

## 1. Project Overview & Mission

UnseenUI is a modern, open-source **shadcn/ui block registry** inspired by `shadcn.ui`. It serves as a single source of truth for production-ready, beautifully designed React 19 components and Next.js 16 App Router blocks that developers can inspect, preview, and install directly via the `shadcn` CLI (`npx shadcn@latest add @unseen-ui/<name>`).

- **Framework**: Next.js 16.2+ (Turbopack, App Router)
- **Runtime Target**: Standard Node.js / Vercel (No Cloudflare Workers/Wrangler/D1/OpenNext tooling).
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) with CSS theme variables.
- **Component Primitives**: shadcn/ui (Radix UI primitives under the hood).
- **Icons**: `lucide-react`.

---

## 2. Design System & Aesthetics Guidelines

### A. Modern OKLCH Color System (`src/app/styles/global.css`)

Never use harsh, classic pure blacks (`#000000`) or stark whites (`#ffffff`). The project uses a curated modern achromatic monochrome OKLCH palette (pure neutrals, Chroma = 0, no blueish tint, soft off-whites and rich graphites):

| Role / Token                   | OKLCH                    | Primary Semantic Usage                                  |
| ------------------------------ | ------------------------ | ------------------------------------------------------- |
| `--background` (light)         | `oklch(0.975 0 0)`       | Soft off-white canvas                                   |
| `--card` (light)               | `oklch(0.992 0 0)`       | Soft paper card surface (not blinding 1.0 white)        |
| `--foreground` (light)         | `oklch(0.18 0 0)`        | Light mode deep graphite typography and actions         |
| `--border` / `--input` (light) | `oklch(0.895 0 0)`       | Clean subtle hairline borders and dividers              |
| `--background` (dark)          | `oklch(0.15 0 0)`        | Dark mode rich obsidian void canvas (not stark #000)    |
| `--card` (dark)                | `oklch(0.22 0 0)`        | Elevated graphite plate (+7% lift, immediately visible) |
| `--foreground` (dark)          | `oklch(0.935 0 0)`       | Dark mode soft chalk foreground typography              |
| `--accent` / `--accent-strong` | Multi-tier accent tokens | Tiered interactive hover and subtle selection states    |
- **Light Canvas**:
  - `--background: oklch(0.975 0 0)`
  - `--foreground: oklch(0.18 0 0)`
  - `--primary: oklch(0.18 0 0)` / `--primary-foreground: oklch(0.975 0 0)`
  - `--secondary: oklch(0.945 0 0)` / `--muted: oklch(0.945 0 0)`
  - `--border: oklch(0.895 0 0)` / `--ring: oklch(0.18 0 0)`
- **Dark Canvas**:
  - `--background: oklch(0.15 0 0)`
  - `--foreground: oklch(0.935 0 0)`
  - `--card: oklch(0.22 0 0)`
  - `--primary: oklch(0.935 0 0)` / `--primary-foreground: oklch(0.15 0 0)`
  - `--border: oklch(0.28 0 0)` / `--ring: oklch(0.70 0 0)`

### B. Strict Rule: Use ONLY shadcn CSS Variables

**NEVER use hardcoded color utility classes** such as:

- `neutral-*` (e.g. `bg-neutral-900`, `text-neutral-500`, `border-neutral-200`)
- `zinc-*` (e.g. `dark:bg-zinc-950`, `dark:border-zinc-800`)
- `slate-*`, `stone-*`, or `gray-*`
- Hardcoded `bg-white dark:bg-black`

**ALWAYS use shadcn semantic variables:**

- Surfaces: `bg-background`, `bg-card`, `bg-muted`, `bg-accent`, `bg-primary`, `bg-secondary`
- Text: `text-foreground`, `text-card-foreground`, `text-muted-foreground`, `text-primary-foreground`
- Borders: `border-border`, `border-input`, `ring-ring`

### C. Strict Rule: Use ONLY shadcn `<Button>`

**NEVER author raw `<button>` HTML elements** in site chrome, pages, or components:

- Always import `Button` from `@/components/ui/button`.
- Use standard variants (`default`, `outline`, `ghost`, `secondary`) and sizes (`default`, `sm`, `lg`, `icon`).
- For links styled as buttons, compose with `Button asChild` wrapping `<Link>`.

### D. Layout, Surfaces & Spacing Rules

- **No Border Dividers or Outer Box Borders**: Do NOT wrap component card surfaces in explicit borders (`border`, `border-border`, etc.) or add horizontal dividing cut lines (`border-t`, `border-b`) across page headers, category lists, or component streams.
- **Pure Borderless Surfaces**: Rely on clean modern whitespace, pure elevated card plates (`rounded-2xl bg-card` or `rounded-3xl bg-card`), and subtle contrast.
- **Zero Drop Shadows**: Do NOT use artificial drop shadows (`shadow`, `shadow-md`, `shadow-lg`, or extra shadows). Use `shadow-none` for completely clean flat elevation.
- **Relaxed & Airy Spacing**: Components must feel chill, roomy, and premium. Use generous internal padding (`p-8 sm:p-12`), spacious field gaps (`space-y-6` to `space-y-8`), and comfortable input dimensions (`h-11`, `h-12`).
- Do **NOT** reintroduce the "Jump to:" quick jump bar in `src/app/(site)/[category]/page.tsx`.

### E. Typography

- Next.js Inter font (`var(--font-sans)`).
- Maximum font weight across site chrome is `font-medium`. Avoid `font-bold` or `font-semibold` in site chrome navigation and labels.

### F. Editorial & Copywriting Standards

- **Zero Em Dashes (`—`)**: Never use em dashes anywhere in metadata titles, descriptions, page headlines, or component captions. Use pipes (`|`), commas, colons, or parentheses instead.
- **Clarity Over Cleverness**: State benefits directly rather than using vague tech buzzwords (e.g. "Production-Ready Component Blocks for Next.js & React" instead of generic names).
- **Action-Oriented CTAs**: Use strong verb + outcome pairings (e.g. `Explore All Blocks`, `Browse Components`, `View Documentation`) instead of weak default placeholders like `Get Started` or `Click Here`.

---

## 3. Project Structure & Code Organization

```
UnseenUI/
├── content/
│   ├── components/            # Single source of truth for registry blocks
│   │   ├── card/              # E.g. card-inverted.tsx, card-master.tsx
│   │   ├── chat/              # E.g. chat-01.tsx, chat-02.tsx
│   │   ├── login/             # E.g. login-01.tsx, login-gradient.tsx
│   │   └── ... (17 categories total)
│   └── docs/                  # Markdown / MDX documentation files
├── public/
│   ├── favicon/               # Dedicated directory for favicon & PWA manifest assets
│   ├── favicon.ico            # Root browser fallback icon
│   └── r/                     # Generated shadcn registry item JSON files
├── scripts/
│   ├── generate-registry.ts   # Scans content/components -> builds public/r/*.json
│   └── generate-blocks-data.ts# Aggregates blocks data and builds component map
└── src/
    ├── app/
    │   ├── styles/
    │   │   ├── global.css     # Modern OKLCH variables and Tailwind v4 config
    │   │   ├── typeset.css    # Typography styles for documentation
    │   │   └── dotmatrix-loader.css # Dot Matrix loader animation styles
    │   ├── layout.tsx         # Root layout with ThemeProvider, metadata, and Inter font
    │   └── (site)/
    │       ├── page.tsx       # Grouped Category Showcase homepage
    │       ├── [category]/
    │       │   ├── page.tsx   # Category stream with live previews & code tabs
    │       │   └── [name]/
    │       │       └── page.tsx # Individual component detail & dependencies
    │       ├── templates/
    │       │   └── page.tsx   # Curated application templates showcase
    │       ├── docs/
    │       │   └── [[...slug]]/page.tsx # Documentation viewer
    │       └── preview/
    │           └── [name]/page.tsx      # Chromeless preview for iframes
    ├── components/
    │   ├── features/          # Domain-driven feature components (each with index.ts barrel)
    │   │   ├── brand/         # Logos, brand button variants, AI chat icons
    │   │   ├── navigation/    # Site header, footer, main-nav, mobile-nav, search, theme-toggle, skeleton
    │   │   ├── block-preview/ # Block preview canvas, code panel, toolbar, viewport controls, cli-command
    │   │   ├── category/      # Category cards, gallery header, category list
    │   │   ├── home/          # Homepage hero section
    │   │   ├── templates/     # Template cards and showcase list
    │   │   ├── docs/          # Docs shell, sidebar, mobile nav, MDX components
    │   │   ├── seo/           # JsonLd structured data schemas
    │   │   ├── feedback/      # Global loading provider, error states, coming-soon
    │   │   ├── backgrounds/   # Dot grid and squares interactive canvas backgrounds
    │   │   ├── buttons/       # Button showcase client and button skeletons
    │   │   └── index.ts       # Master barrel exporting all features
    │   ├── dotmates/          # Mascot / character avatar component system
    │   ├── skeletons/         # Modular wireframe skeletons & dispatcher router
    │   │   ├── types.ts       # Shared skeleton interfaces
    │   │   ├── card-skeletons.tsx
    │   │   ├── chat-skeletons.tsx
    │   │   ├── login-skeletons.tsx
    │   │   ├── nav-skeletons.tsx
    │   │   ├── marketing-skeletons.tsx
    │   │   ├── content-skeletons.tsx
    │   │   ├── category-skeleton.tsx # Lightweight router / dispatcher
    │   │   └── index.ts       # Barrel export
    │   └── ui/                # Core shadcn UI primitives (button, badge, dialog, etc.)
    │       └── custom/        # Heavy engine renderers (dotmatrix-core, metallic-paint, etc.)
    └── lib/
        ├── registry.ts        # Type definitions and registry reader utilities
        ├── blocks-data.json   # Auto-generated static block cache
        └── block-components.tsx # Auto-generated component map for SSR rendering
```

---

## 4. Build & Workflow Commands

UnseenUI strictly uses **pnpm** (`pnpm@12.x`). Never use `npm` or `yarn`. Always execute commands through pnpm:

| Command                      | Purpose                                                                  |
| ---------------------------- | ------------------------------------------------------------------------ |
| `pnpm dev`                   | Starts Next.js Turbopack development server on port 3000.                |
| `pnpm run generate:registry` | Parses `content/components/` and writes `public/r/<name>.json`.          |
| `pnpm run generate:blocks`   | Generates `src/lib/blocks-data.json` and `src/lib/block-components.tsx`. |
| `pnpm tsc --noEmit`          | Strict TypeScript verification (must exit 0 with 0 errors).              |
| `pnpm build`                 | Runs prebuild generation scripts and builds all static routes.           |

> **IMPORTANT**: Whenever you add, rename, or edit a block in `content/components/`, you **MUST** run:
>
> ```bash
> pnpm run generate:registry && pnpm run generate:blocks
> ```

---

## 5. Adding New Blocks to the Registry

1. Create `content/components/<category>/<name>.tsx`:
   - Include JSDoc with `@title` and `@description`.
   - Ensure `"use client";` is present if using React state/hooks.
   - Use shadcn semantic tokens (`bg-card`, `bg-muted`, `text-foreground`, etc.).
   - **Zero Shadows & Zero Card Borders**: Always use borderless card surfaces (`rounded-3xl bg-card shadow-none`) with no drop shadows.
   - **Relaxed Spacing**: Give components generous padding and breathing room (`p-8 sm:p-12`, comfortable gap sizing).
2. Run code generators:

   ```bash
   pnpm run generate:registry && pnpm run generate:blocks
   ```
3. Add a matching wireframe skeleton in `src/components/skeletons/` under the appropriate domain module.
4. Add the case entry to `src/components/skeletons/category-skeleton.tsx`.
5. Verify build:

   ```bash
   pnpm tsc --noEmit && pnpm build
   ```

---

## 6. Golden Rules for AI Agents

1. **Do Not Hallucinate Colors**: Never introduce `neutral-*`, `zinc-*`, `stone-*`, or `gray-*` classes in site chrome or skeleton components.
2. **Do Not Use Raw `<button>`**: Always import and use shadcn's `<Button>` primitive.
3. **Do Not Add Dividing Lines or Card Borders**: Never inject `border-t`, `border-b`, or outer card borders (`border border-border`) on components. Keep surfaces borderless.
4. **No "Jump to" Bars**: Do not restore the "Jump to:" navigation bar on category pages.
5. **Keep Skeletons Modular**: Do not place new wireframes into `category-skeleton.tsx`; place them in their respective domain files (`card-skeletons.tsx`, `chat-skeletons.tsx`, etc.).
6. **Zero TypeScript Errors**: Every single task must leave `pnpm tsc --noEmit` and `pnpm build` exiting with code 0.
7. **No Em Dashes (`—`)**: Never use em dashes anywhere in metadata titles, descriptions, page headlines, or component subtitles. Use pipes (`|`), commas, colons, or parentheses.
8. **Clean Favicon Organization**: Never dump loose favicon/PWA binary files into `src/app/` or keep temporary generator folders (`favicon-for-*`). All favicon and web app manifest assets must be placed inside `public/favicon/` (with a root `public/favicon.ico` fallback) and linked in `src/app/layout.tsx`.
9. **Conversion-Driven Copywriting**: Follow `copywriting` skill principles: use clear, benefit-driven headlines and specific action verbs in CTAs (`Explore All Blocks`, `Browse Components`, `View Documentation`) rather than vague placeholders (`Get Started`, `Click Here`).
10. **External Block Extraction**: Strictly follow Section 7 when extracting blocks from external codebases. Always use clean HEX color values rather than verbose `oklch(...)` syntax, preserve button gradients/insets, and ensure the block never depends on host theme variables.
11. **Clean, Chill UI and UX (No Borders, No Shadows)**: Never add drop shadows (`shadow-none` always), outer card borders, marketing banners, or unsolicited decorative icons. Maintain relaxed, airy, and premium spacing across all future components.

---

## 7. Migration & Extraction Protocol for External Components

When migrating or extracting reusable UI blocks, buttons, or full page sections from an external/previous project (e.g., another repository or design system) into UnseenUI, follow this protocol to guarantee visual fidelity and self-containment.

### Principle 1: Visual Fidelity Over Host Theme Inheritance

- **Preserve the Original Visual Design**: An extracted block must keep the exact look and feel of the original source project.
- **Do Not Blindly Inherit Host Theme**: If the source project uses a specific color (such as an electric blue `--primary: #0055FF` or `#3171C6`), do NOT leave `bg-primary` if UnseenUI's host theme would turn it black (`#101010`).
- **Use HEX Values (Not OKLCH)**: When hardcoding colors from an external project, always convert and use clean **HEX color notation** (e.g., `#0055FF`, `#3171C6`, `#1E293B`, `#FFFFFF`, `#F8FAFC`, `#E2E8F0`) rather than verbose `oklch(...)` syntax.

### Principle 2: Inspection & Theme Resolution

1. **Inspect the Source Project**:
   - Locate the component file, all internal components it imports, and any local CSS/Tailwind utilities.
   - Inspect the source project's global theme file (e.g., `globals.css` or Tailwind config) to find the concrete color values for `:root` and `.dark`.
2. **Resolve Theme-Dependent Variables**:
   - Replace source-specific variables (`--primary`, `--primary-foreground`, `--accent`, ambient glows, etc.) with their concrete HEX values.
   - Ensure light and dark mode appearances are preserved using standard Tailwind `dark:` variants if the component changes between themes.
3. **Preserve Tactile Styling & Gradients**:
   - Preserve exact gradient directions, stops, opacities, and hover/active transitions.
   - Preserve tactile Tailwind utilities (e.g. `inset-shadow-xs`, `inset-shadow-[#e9e8e5]`, `backdrop-blur`, `shadow-sm`).

### Principle 3: Button Extraction Protocol

When extracting custom buttons:

1. **Extract Exact Classes**: Extract the exact variant classes (default/primary gradient, outline, secondary, soft destructive) from the source project's `button.tsx`.
2. **Standardize on shadcn `<Button>`**: Always render via shadcn's `<Button>` primitive (`import { Button } from "@/components/ui/button"`), applying the extracted classes to `className`.
3. **Add to Button Collections**: Whenever a distinctive button style is extracted, add a showcased variant to [button-collection.tsx](./content/components/buttons/button-collection.tsx) so developers can easily preview and copy the classes.

### Principle 4: Self-Containment & Isolation

- **No External State or Routers**: Strip out proprietary routers (`@tanstack/react-router`, custom hooks), replacing navigation triggers with standard `<Button asChild><Link href="...">` or local demo state.
- **Icons**: Replace proprietary or external icon sets with standard `lucide-react` equivalents (not use sparkles icon ).
- **Do NOT Alter UnseenUI's Host Theme**: Never alter `src/app/styles/global.css` or the host site's core variables just to make an extracted block look right. The block itself must encapsulate its design.

### Principle 5: Standard Verification Workflow

After extracting or updating any component:

1. Run registry and block generators:

   ```bash
   pnpm run generate:registry && pnpm run generate:blocks
   ```
2. Add a matching wireframe skeleton in `src/components/skeletons/<domain>-skeletons.tsx` and register it in `category-skeleton.tsx`.
3. Verify zero errors:

   ```bash
   pnpm tsc --noEmit && pnpm build
   ```
4. Confirm with the user before performing any remote git operations (`git push`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
