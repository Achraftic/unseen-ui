import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { codeToHtml } from "shiki";
import { getCategories, getCategory, getBlocksByCategory } from "@/lib/registry";
import {
  BlockPreviewWrapper,
  JsonLd,
  getBreadcrumbSchema,
  getCategoryCollectionSchema,
} from "@/components/site";
import { generateBasicUsageCode } from "@/lib/block-usage";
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
          url: `${siteConfig.url}/${cat.name}/opengraph-image`,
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
      images: [`${siteConfig.url}/${cat.name}/opengraph-image`],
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
      const [html, usageHtml] = await Promise.all([
        codeToHtml(block.code.trim(), {
          lang: "tsx",
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        }),
        codeToHtml(generateBasicUsageCode(block).trim(), {
          lang: "tsx",
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        }),
      ]);
      return { block, html, usageHtml };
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
      <div className="site-container site-section">
        {/* Back Link */}
        <div className="mb-6">
          <Button asChild variant="secondary" size="icon-sm" className="group">
            <Link href="/" aria-label="Back to all component groups">
              <ArrowLeft className="size-3.5 rotate-45 transition-transform duration-300 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Button>
        </div>

        {/* Category Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3">
            <h1 className="font-medium text-3xl text-foreground capitalize tracking-tight sm:text-4xl">
              {cat.title}
            </h1>
            <span className="rounded-md border border-border bg-muted px-2.5 py-0.5 text-muted-foreground text-xs">
              {cat.count} {cat.count === 1 ? "block" : "blocks"}
            </span>
          </div>
          <p className="mt-2.5 max-w-xl text-muted-foreground text-sm leading-relaxed">
            Pre-built, responsive {cat.title.toLowerCase()} components for your application.
            Includes live preview, source code, and shadcn CLI install commands.
          </p>
        </div>

        {/* Category Blocks Stream */}
        <div className="section-stream">
          {highlightedBlocks.map(({ block, html, usageHtml }) => (
            <div key={block.name} className="scroll-mt-20 space-y-4" id={block.name}>
              <BlockPreviewWrapper
                block={block}
                codeHtml={html}
                usageHtml={usageHtml}
                showDetailsLink={true}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
