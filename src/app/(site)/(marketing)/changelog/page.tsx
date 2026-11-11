import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { JsonLd, getBreadcrumbSchema } from "@/components/features/seo";

export const metadata: Metadata = {
  title: `Changelog | What's New in ${siteConfig.name}`,
  description: `Explore the latest component blocks, registry additions, and architectural updates across ${siteConfig.name}.`,
  alternates: {
    canonical: "/changelog",
  },
  openGraph: {
    title: `Changelog | ${siteConfig.name}`,
    description: `Explore the latest component blocks, registry additions, and architectural updates across ${siteConfig.name}.`,
    url: `${siteConfig.url}/changelog`,
    type: "website",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  twitter: {
    card: "summary_large_image",
    title: `Changelog | ${siteConfig.name}`,
    description: `Explore the latest component blocks, registry additions, and architectural updates across ${siteConfig.name}.`,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

interface ChangelogEntry {
  version: string;
  date: string;
  isLatest?: boolean;
  title: string;
  description: string;
  highlights: {
    category: "Features" | "New Blocks" | "Architecture";
    text: string;
    link?: { href: string; label: string };
  }[];
}

const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "v1.3.0",
    date: "September 24, 2026",
    isLatest: true,
    title: "UnseenUI Rebrand, Multi-Package Manager CLI & Centralized Constants",
    description:
      "A milestone update transitioning the project identity to UnseenUI, introducing multi-package-manager CLI copying, strict pnpm enforcement, and a single source of truth configuration architecture.",
    highlights: [
      {
        category: "Architecture",
        text: "Centralized all project branding, repository links, domains, and storage keys into a single constants configuration file (src/lib/constants.ts).",
      },
      {
        category: "Features",
        text: "Interactive package manager switcher on all component previews with instant support for pnpm, bun, yarn, and npm.",
      },
      {
        category: "Architecture",
        text: "Official registry migration to the @unseen-ui namespace and https://unseenui.vercel.app distribution endpoints.",
      },
      {
        category: "Architecture",
        text: "Strict pnpm enforcement with automated preinstall guardrails to prevent dependency override conflicts.",
      },
      {
        category: "Features",
        text: "Updated OpenGraph generators with the UnseenUI 'U' monogram badge and refined dark obsidian palette.",
      },
    ],
  },
  {
    version: "v1.2.0",
    date: "September 18, 2026",
    title: "Card Spotlight, AI Chatbot Workspace & POS System Blocks",
    description:
      "Expanded the component catalogue with tactile card spotlight interactions, an AI chatbot workspace with conversation history, administrative dashboards, and point-of-sale layout primitives.",
    highlights: [
      {
        category: "New Blocks",
        text: "Added Card Spotlight (card-spotlight) with interactive radial cursor tracking and hairline borders.",
        link: { href: "/card", label: "View Card Blocks" },
      },
      {
        category: "New Blocks",
        text: "Added AI Assistant Workspace (ai-chat-workspace) featuring conversation history, model selector, expandable thought process, and tactile prompt input.",
        link: { href: "/chat", label: "View Chat Blocks" },
      },
      {
        category: "New Blocks",
        text: "Extracted and integrated point-of-sale (POS) and administrative dashboard primitives with responsive sidebar navigation.",
        link: { href: "/sidebar", label: "View Sidebar Blocks" },
      },
      {
        category: "Architecture",
        text: "Engineered bespoke domain wireframe skeletons with inverted corner badges to prevent visual layout shifts during page transitions.",
      },
      {
        category: "Features",
        text: "Introduced tactile Button Styles Collection with aurora refraction beams, electric gradients, and glass depth.",
        link: { href: "/buttons", label: "View Button Collection" },
      },
    ],
  },
  {
    version: "v1.1.0",
    date: "September 12, 2026",
    title: "Dynamic Social Cards, Automated LLM Manifests & Production Readiness",
    description:
      "Engineered automated social metadata cards, production error boundaries, live GitHub social proof, and full llms.txt integration for AI coding tools.",
    highlights: [
      {
        category: "Features",
        text: "Per-block and per-category dynamic OpenGraph image generation powered by Next.js ImageResponse and Edge runtime.",
      },
      {
        category: "Architecture",
        text: "Automated generation of public/llms.txt and public/llms-full.txt catalogs for instant discovery by LLMs and AI agents.",
      },
      {
        category: "Architecture",
        text: "Standardized production error boundaries, recovery states, and schema.org JSON-LD structured data across all routes.",
      },
      {
        category: "Features",
        text: "Live GitHub stargazer badge in site navigation with session cache fallback.",
      },
      {
        category: "New Blocks",
        text: "Added dedicated 404 error blocks with creative copy and home navigation triggers.",
        link: { href: "/not-found", label: "View 404 Blocks" },
      },
    ],
  },
  {
    version: "v1.0.0",
    date: "September 10, 2026",
    title: "Initial Public Registry Launch",
    description:
      "UnseenUI launched as a modern, open-source shadcn/ui block registry built from the ground up for Next.js 16 and React 19.",
    highlights: [
      {
        category: "New Blocks",
        text: "40+ production-ready component blocks across 17 categories including Buttons, Chat, Login, CTA, Tables, and Forms.",
        link: { href: "/", label: "Browse All Blocks" },
      },
      {
        category: "Architecture",
        text: "Direct shadcn CLI integration: install any component into your project with npx shadcn@latest add @unseen-ui/<name>.",
      },
      {
        category: "Architecture",
        text: "Curated OKLCH design tokens (Off White, Ivory, Nude, Obsidian) with soft tactile shadows and hairline borders.",
      },
      {
        category: "Features",
        text: "Keyboard-first Command-K search dialog indexing categories and blocks with instant fuzzy jump.",
      },
      {
        category: "Features",
        text: "Interactive Dot Matrix canvas background and Shiki server-side code syntax highlighting.",
      },
    ],
  },
];

export default function ChangelogPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Changelog", url: "/changelog" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {/* Back Link */}
        <div className="mb-8">
          <Button asChild variant="secondary" size="icon-xs" className="group">
            <Link href="/" aria-label="Back to component groups">
              <ArrowLeft className="size-3.5 transition-transform duration-300 ease-out group-hover:-translate-x-0.5" />
            </Link>
          </Button>
        </div>

        {/* Markdown-style Prose Content */}
        <article className="typeset typeset-docs space-y-16">
          {/* Header */}
          <div className="space-y-3">
            <h1 className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl">
              Changelog
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              New updates, component drops, and improvements across the {siteConfig.name} registry.
            </p>
          </div>

          {/* Entries */}
          <div className="space-y-16">
            {CHANGELOG_ENTRIES.map((entry) => (
              <section key={entry.version} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-foreground text-xl font-medium tracking-tight">
                      {entry.version}: {entry.title}
                    </h2>
                    {entry.isLatest && (
                      <span className="bg-muted text-foreground rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase">
                        Latest
                      </span>
                    )}
                  </div>
                  <time className="text-muted-foreground text-xs">{entry.date}</time>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">{entry.description}</p>

                <ul className="space-y-2.5 text-sm">
                  {entry.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-muted-foreground select-none">•</span>
                      <div className="text-foreground flex-1">
                        <span className="text-foreground font-medium">{item.category}: </span>
                        <span>{item.text} </span>
                        {item.link && (
                          <Link
                            href={item.link.href}
                            className="text-foreground hover:text-muted-foreground font-medium underline underline-offset-4 transition-colors">
                            {item.link.label} →
                          </Link>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
