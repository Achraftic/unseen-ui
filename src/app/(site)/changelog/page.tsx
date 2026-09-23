import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { JsonLd, getBreadcrumbSchema } from "@/components/site";

export const metadata: Metadata = {
  title: "Changelog | What's New in UnseenUI",
  description:
    "Explore the latest component blocks, registry additions, and architectural updates across UnseenUI.",
  alternates: {
    canonical: "/changelog",
  },
  openGraph: {
    title: `Changelog | ${siteConfig.name}`,
    description:
      "Explore the latest component blocks, registry additions, and architectural updates across UnseenUI.",
    url: `${siteConfig.url}/changelog`,
    type: "website",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  twitter: {
    card: "summary_large_image",
    title: `Changelog | ${siteConfig.name}`,
    description:
      "Explore the latest component blocks, registry additions, and architectural updates across UnseenUI.",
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
    version: "v1.2.0",
    date: "March 2026",
    isLatest: true,
    title: "Dynamic Social Cards, GitHub Social Proof & Dependency Helpers",
    description:
      "A release introducing automated OpenGraph image generation, live GitHub star counter, 1-click dependency install helpers, and cross-category discovery recommendations.",
    highlights: [
      {
        category: "Features",
        text: "Per-block and per-category dynamic OpenGraph cards powered by Next.js ImageResponse.",
      },
      {
        category: "New Blocks",
        text: "Added new production-ready 404 error blocks, interactive chat interfaces, and hover cards.",
        link: { href: "/not-found", label: "View 404 Blocks" },
      },
      {
        category: "Architecture",
        text: "Added 1-click dependency install commands for both package dependencies and shadcn UI primitives on block detail pages.",
      },
      {
        category: "Features",
        text: "Integrated live GitHub star count in site header chrome with cached fallback support.",
      },
      {
        category: "Architecture",
        text: "Cross-category component recommendations on block detail pages for continuous discovery.",
      },
    ],
  },
  {
    version: "v1.1.0",
    date: "February 2026",
    title: "Responsive Canvas & Performance Optimization",
    description:
      "Expanded testing capabilities with multi-device viewport toggles, server-rendered Shiki code highlighting, and structured SEO schemas.",
    highlights: [
      {
        category: "Features",
        text: "Responsive viewport preview toggles supporting Desktop, Tablet (65%), and Mobile (35%) simulation.",
      },
      {
        category: "Architecture",
        text: "Zero-runtime Shiki syntax highlighting on the server with dual light and dark theme token rendering.",
      },
      {
        category: "Features",
        text: "Dedicated chromeless fullscreen preview routes for iframe embedding and isolated testing.",
      },
      {
        category: "Architecture",
        text: "Automated JSON-LD Schema.org structured data (BreadcrumbList, CollectionPage, and ComponentBlock schemas).",
      },
      {
        category: "Features",
        text: "Global dot-matrix loading indicators with zero layout shift during category navigation.",
      },
    ],
  },
  {
    version: "v1.0.0",
    date: "January 2026",
    title: "Initial Public Release",
    description:
      "ShadowUI launched as an open-source shadcn/ui block registry tailored for Next.js 16 and React 19.",
    highlights: [
      {
        category: "New Blocks",
        text: "44+ initial component blocks across 18 categories including Buttons, Chat, Marketing, Forms, and Headers.",
        link: { href: "/", label: "Browse All Blocks" },
      },
      {
        category: "Architecture",
        text: "Direct shadcn CLI support: install any component into your project with npx shadcn@latest add @shadow-ui/<name>.",
      },
      {
        category: "Architecture",
        text: "Curated OKLCH design tokens (Off White, Ivory, Nude, Obsidian) with soft tactile shadows and hairline borders.",
      },
      {
        category: "Features",
        text: "Keyboard-first Command-K search dialog indexing categories and blocks with instant fuzzy jump.",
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
              <ArrowLeft className="size-3.5 rotate-45 transition-transform duration-300 ease-out" />
            </Link>
          </Button>
        </div>

        {/* Markdown-style Prose Content */}
        <article className="typeset typeset-docs space-y-16">
          {/* Header */}
          <div className="space-y-3">
            <h1 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
              Changelog
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              New updates, component drops, and improvements across the ShadowUI registry.
            </p>
          </div>

          {/* Entries */}
          <div className="space-y-16">
            {CHANGELOG_ENTRIES.map((entry) => (
              <section key={entry.version} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-medium text-foreground text-xl tracking-tight">
                      {entry.version}: {entry.title}
                    </h2>
                    {entry.isLatest && (
                      <span className="rounded-full bg-muted px-2 py-0.5 font-medium text-[10px] text-foreground uppercase tracking-wide">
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
                      <span className="select-none text-muted-foreground">•</span>
                      <div className="flex-1 text-foreground">
                        <span className="font-medium text-foreground">{item.category}: </span>
                        <span>{item.text} </span>
                        {item.link && (
                          <Link
                            href={item.link.href}
                            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground">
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
