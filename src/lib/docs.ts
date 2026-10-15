import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { getBreadcrumbSchema } from "@/components/features/seo";

export interface DocConfig {
  slug: string;
  fileName: string;
  title: string;
  description: string;
  path: string;
}

export interface DocItem extends DocConfig {
  content: string;
}

export const DOCS_DIR = path.join(process.cwd(), "content/docs");

export const DOCS_CONFIG: DocConfig[] = [
  {
    slug: "",
    fileName: "index.mdx",
    title: "Introduction",
    description:
      "Production-ready, accessible UI components and blocks built with Radix UI and Tailwind CSS.",
    path: "/docs",
  },
  {
    slug: "quick-start",
    fileName: "quick-start.mdx",
    title: "Quick Start",
    description: "Start building faster with UnseenUI components and blocks in minutes.",
    path: "/docs/quick-start",
  },
  {
    slug: "components",
    fileName: "components.mdx",
    title: "Architecture & Blocks Overview",
    description:
      "Detailed overview of component primitives, block layouts, and full-page templates.",
    path: "/docs/components",
  },
  {
    slug: "mcp",
    fileName: "mcp.mdx",
    title: "Model Context Protocol (MCP)",
    description:
      "Connect your AI coding assistants directly to the UnseenUI registry via Model Context Protocol.",
    path: "/docs/mcp",
  },
];

// Backward-compatibility redirects for old component URLs
export const REDIRECT_MAP: Record<string, string> = {
  login: "/login",
  card: "/card",
  faqs: "/faqs",
  header: "/header",
  "ai-elements": "/ai-elements",
  chat: "/ai-elements",
  button: "/buttons",
  checkbox: "/forms",
  input: "/forms",
};

export function getAllDocStaticParams() {
  return [{ slug: [] }, { slug: ["quick-start"] }, { slug: ["components"] }, { slug: ["mcp"] }];
}

export function getDocConfigBySlug(slug?: string[]): DocConfig | null {
  const slugKey = slug && slug.length > 0 ? slug[0] : "";
  if (slug && slug.length > 1) {
    return null;
  }
  return DOCS_CONFIG.find((doc) => doc.slug === slugKey) ?? null;
}

export function getDocBySlug(slug?: string[]): DocItem | null {
  const config = getDocConfigBySlug(slug);
  if (!config) {
    return null;
  }

  const filePath = path.join(DOCS_DIR, config.fileName);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const rawSource = fs.readFileSync(filePath, "utf-8");
  // Strip frontmatter if present for clean rendering in MDXRemote
  const content = rawSource.replace(/^---[\s\S]*?---/, "").trim();

  return {
    ...config,
    content,
  };
}

export function getDocMetadata(slug?: string[]): Metadata {
  const config = getDocConfigBySlug(slug);
  const title = config ? `${config.title} | UnseenUI` : "Documentation | UnseenUI";
  const description =
    config?.description ??
    "Production-ready, accessible UI components and blocks built with Radix UI and Tailwind CSS.";
  const pathSlug = config?.path ?? "/docs";

  return {
    title,
    description,
    keywords: [
      "unseenui documentation",
      "shadcn blocks setup",
      "nextjs 16 ui tutorial",
      "react 19 component registry",
      "tailwind v4 setup",
    ],
    alternates: {
      canonical: pathSlug,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}${pathSlug}`,
      type: "article",
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.url}/opengraph-image`],
    },
  };
}

export function getDocStructuredData(doc: DocItem) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Documentation", url: "/docs" },
        ...(doc.path !== "/docs" ? [{ name: doc.title, url: doc.path }] : []),
      ]),
      {
        "@type": "TechArticle",
        headline: doc.title,
        url: `${siteConfig.url}${doc.path}`,
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        author: {
          "@type": "Person",
          name: siteConfig.author.name,
          url: siteConfig.author.url,
        },
      },
    ],
  };
}
