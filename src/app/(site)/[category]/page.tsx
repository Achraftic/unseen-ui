import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { codeToHtml } from "shiki";
import { getCategories, getCategory, getBlocksByCategory } from "@/lib/registry";
import { BlockPreviewWrapper } from "@/components/site/block-preview-wrapper";
import {
  JsonLd,
  getBreadcrumbSchema,
  getCategoryCollectionSchema,
} from "@/components/site/json-ld";
import { siteConfig } from "@/lib/site";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((cat) => ({
    category: cat.name,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Category Not Found" };

  const title = `${cat.title} Blocks`;
  const description = `Browse ${cat.count} pre-built ${cat.title.toLowerCase()} UI component blocks with live previews, source code, and shadcn CLI install commands.`;

  return {
    title,
    description,
    keywords: [
      `${cat.title.toLowerCase()} components`,
      `${cat.title.toLowerCase()} blocks`,
      "shadcn blocks",
      "react 19",
      "nextjs 16",
      "tailwind css",
    ],
    alternates: {
      canonical: `/${cat.name}`,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/${cat.name}`,
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${cat.title} Blocks | ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [`${siteConfig.url}/opengraph-image`],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) {
    notFound();
  }

  const blocks = getBlocksByCategory(category);

  // Pre-generate Shiki code highlights on the server
  const highlightedBlocks = await Promise.all(
    blocks.map(async (block) => {
      const html = await codeToHtml(block.code.trim(), {
        lang: "tsx",
        themes: {
          light: "github-light",
          dark: "github-dark-default",
        },
        defaultColor: false,
      });
      return { block, html };
    }),
  );

  const categoryStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: cat.title, url: `/${cat.name}` },
      ]),
      getCategoryCollectionSchema(cat.name, cat.title, blocks),
    ],
  };

  return (
    <>
      <JsonLd data={categoryStructuredData} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-muted-foreground text-xs transition-colors hover:text-foreground">
            <ArrowLeft className="size-3.5" />
            <span>Back to all component groups</span>
          </Link>
        </div>

        {/* Category Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <h1 className="font-medium text-3xl text-foreground capitalize tracking-tight sm:text-4xl">
              {cat.title}
            </h1>
            <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-muted-foreground text-xs">
              {cat.count} {cat.count === 1 ? "block" : "blocks"}
            </span>
          </div>
          <p className="mt-2 max-w-xl text-muted-foreground text-sm">
            Pre-built, responsive {cat.title.toLowerCase()} components for your application. Includes
            live preview, source code, and shadcn CLI install commands.
          </p>
        </div>

        {/* Category Blocks Stream */}
        <div className="space-y-20">
          {highlightedBlocks.map(({ block, html }) => (
            <div key={block.name} className="scroll-mt-20 space-y-4" id={block.name}>
              <BlockPreviewWrapper block={block} codeHtml={html} showDetailsLink={true} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
