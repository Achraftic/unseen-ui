/**
 * Single Source of Truth for all Project Constants & Branding Configuration.
 * 
 * Edit this file whenever you need to:
 * - Rename the project or change display branding
 * - Switch primary or fallback domains
 * - Update GitHub repository name, owner, or links
 * - Change the CLI package prefix / registry namespace
 * - Update author details or social links
 * - Update browser storage keys
 */

// ============================================================================
// 1. Brand Identity
// ============================================================================
export const BRAND_NAME = "UnseenUI";
export const BRAND_SHORT_NAME = "UnseenUI";
export const BRAND_INITIAL = "U";
export const BRAND_TAGLINE = "Production-Ready shadcn/ui Blocks Registry";

// ============================================================================
// 2. Domain & Hosting Configuration
// ============================================================================
// Set NEXT_PUBLIC_SITE_URL in your Vercel project environment variables to override
export const DEFAULT_SITE_URL = "https://unseen-ui.vercel.app";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;

// ============================================================================
// 3. CLI, NPM & Registry Ecosystem
// ============================================================================
export const CLI_PACKAGE_NAME = "unseen-ui";
export const CLI_PACKAGE_PREFIX = "@unseen-ui";
export const REGISTRY_CATALOG_NAME = "unseen-ui";
export const REGISTRY_BASE_URL = `${SITE_URL}/r`;

// ============================================================================
// 4. Repository & Author
// ============================================================================
export const GITHUB_USERNAME = "Achraftic";
export const GITHUB_REPO_NAME = "unseen-ui"; // Update when the GitHub repo is renamed
export const GITHUB_REPO_SLUG = `${GITHUB_USERNAME}/${GITHUB_REPO_NAME}`;
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_SLUG}`;

export const AUTHOR_CONFIG = {
  name: "Achraf Tichirra",
  url: `https://github.com/${GITHUB_USERNAME}`,
  github: `https://github.com/${GITHUB_USERNAME}`,
} as const;

// ============================================================================
// 5. Social & Community
// ============================================================================
export const SOCIAL_LINKS = {
  twitter: "@unseen_ui",
  twitterUrl: "https://x.com/unseen_ui",
  github: GITHUB_REPO_URL,
  shadcn: "https://ui.shadcn.com",
} as const;

// ============================================================================
// 6. Browser Storage Keys & Events
// ============================================================================
export const STORAGE_KEYS = {
  packageManager: "unseen_ui_package_manager",
  packageManagerChange: "unseen_ui_package_manager_change",
  githubStarsCache: "unseenui_github_stars",
} as const;

// ============================================================================
// 7. SEO & Metadata
// ============================================================================
export const SITE_METADATA = {
  title: `${BRAND_NAME} | ${BRAND_TAGLINE}`,
  titleTemplate: `%s | ${BRAND_NAME}`,
  description:
    "Free, open-source React 19 and Next.js 16 component blocks. Inspect live previews, copy TypeScript source, and install directly via the shadcn CLI.",
  keywords: [
    "shadcn",
    "shadcn ui",
    "shadcn blocks",
    "tailwind css",
    "tailwind v4",
    "nextjs 16",
    "react 19",
    "component registry",
    "ui blocks",
    "copy paste components",
    "radix ui",
    "open source ui",
    "web development",
    "design system",
  ],
} as const;

// ============================================================================
// Consolidated Site Configuration Object
// ============================================================================
export const SITE_CONFIG = {
  name: BRAND_NAME,
  shortName: BRAND_SHORT_NAME,
  initial: BRAND_INITIAL,
  tagline: BRAND_TAGLINE,
  title: SITE_METADATA.title,
  titleTemplate: SITE_METADATA.titleTemplate,
  description: SITE_METADATA.description,
  url: SITE_URL,
  defaultUrl: DEFAULT_SITE_URL,
  cli: {
    packageName: CLI_PACKAGE_NAME,
    packagePrefix: CLI_PACKAGE_PREFIX,
    catalogName: REGISTRY_CATALOG_NAME,
    registryUrl: REGISTRY_BASE_URL,
  },
  author: AUTHOR_CONFIG,
  links: {
    github: GITHUB_REPO_URL,
    shadcn: SOCIAL_LINKS.shadcn,
  },
  socials: SOCIAL_LINKS,
  storage: STORAGE_KEYS,
  keywords: [...SITE_METADATA.keywords],
} as const;
