import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { codeToHtml } from "shiki";
import { getAllBlocks, getBlock, getAdjacentBlocks } from "@/lib/registry";

import {
  BlockDependencies,
  BlockPagination,
  BlockPreviewWrapper,
  CopyPageAiButton,
} from "@/components/features/block-preview";
import { ButtonExamplesClient } from "@/components/features/buttons";
import { JsonLd, getBreadcrumbSchema, getComponentBlockSchema } from "@/components/features/seo";
import { generateBasicUsageCode } from "@/lib/block-usage";
import { getButtonExampleCode } from "@/lib/button-examples-code";
import { siteConfig } from "@/lib/site";
import { Badge } from "@/components/ui/badge";

interface BlockPageProps {
  params: Promise<{
    category: string;
    name: string;
  }>;
}

export async function generateStaticParams() {
  const blocks = getAllBlocks();
  return blocks.map((block) => ({
    category: block.category,
    name: block.name,
  }));
}

export async function generateMetadata({ params }: BlockPageProps): Promise<Metadata> {
  const { category, name } = await params;
  const block = getBlock(name);
  if (!block || block.category.toLowerCase() !== category.toLowerCase()) {
    return { title: "Block Not Found" };
  }

  const categoryTitle = block.category.charAt(0).toUpperCase() + block.category.slice(1);
  const title = `${block.title} | ${categoryTitle} Block`;
  const cleanDescription = block.description.replace(/—/g, " - ").trim();
  const fullDescription = `${cleanDescription} Install into your Next.js project with one command: npx shadcn@latest add @unseen-ui/${block.name}.`;

  return {
    title,
    description: fullDescription,
    keywords: [
      block.name,
      block.title.toLowerCase(),
      `${block.category} block`,
      "shadcn ui block",
      "react 19 component",
      "nextjs 16 block",
      ...block.dependencies,
    ],
    alternates: {
      canonical: `/${block.category}/${block.name}`,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description: fullDescription,
      url: `${siteConfig.url}/${block.category}/${block.name}`,
      type: "article",
      images: [
        {
          url: `${siteConfig.url}/${block.category}/${block.name}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${block.title} | ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description: fullDescription,
      images: [`${siteConfig.url}/${block.category}/${block.name}/opengraph-image`],
    },
  };
}

export default async function BlockDetailPage({ params }: BlockPageProps) {
  const { category, name } = await params;
  const block = getBlock(name);

  if (!block || block.category.toLowerCase() !== category.toLowerCase()) {
    notFound();
  }

  const categoryTitle = block.category.charAt(0).toUpperCase() + block.category.slice(1);

  // Adjacent blocks for pagination
  const adjacentBlocks = getAdjacentBlocks(block.category, block.name);

  const buttonExamples =
    block.category.toLowerCase() === "buttons" && block.name !== "button-collection-01"
      ? getButtonExampleCode(block.name)
      : null;

  // Syntax highlight code on server
  const [highlightedCode, highlightedUsageCode, sizesCodeHtml, iconCodeHtml] = await Promise.all([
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
    buttonExamples
      ? codeToHtml(buttonExamples.sizesCode.trim(), {
          lang: "tsx",
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        })
      : Promise.resolve(""),
    buttonExamples
      ? codeToHtml(buttonExamples.iconCode.trim(), {
          lang: "tsx",
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        })
      : Promise.resolve(""),
  ]);

  const blockStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: categoryTitle, url: `/${block.category}` },
        { name: block.title, url: `/${block.category}/${block.name}` },
      ]),
      getComponentBlockSchema(block),
    ],
  };

  return (
    <>
      <JsonLd data={blockStructuredData} />
      <div className="w-full">
        {/* Breadcrumbs / Back navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-muted-foreground text-xs">
          <Link
            href={`/${block.category}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            <span className="capitalize">{block.category}</span>
          </Link>
          <span aria-hidden="true">
            <ChevronRight className="size-3.5" />
          </span>
          <span className="font-medium text-foreground" aria-current="page">
            {block.name}
          </span>
        </nav>

        {/* Block Header */}
        <div className="mb-10 space-y-3.5">
          <div className="flex flex-wrap-reverse items-center justify-between gap-4">
            <div className="relative inline-flex items-center">
              <h1 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
                {block.title}
              </h1>
              {block.isNew && (
                <Badge className="absolute -top-4 -right-5 sm:-right-10" variant="info">
                  New
                </Badge>
              )}
            </div>

            <CopyPageAiButton block={block} />
          </div>
          <p className="max-w-2xl text-muted-foreground text-sm leading-relaxed">
            {block.description}
          </p>
        </div>

        {/* Main Interactive Block View (Default Button) */}
        <div className="mt-8">
          <BlockPreviewWrapper
            block={block}
            codeHtml={highlightedCode}
            usageHtml={highlightedUsageCode}
            showDetailsLink={false}
          />
        </div>

        {/* Examples Section for Buttons (Sizes & With Icon) */}
        {buttonExamples && (
          <ButtonExamplesClient
            blockName={block.name}
            sizesCode={buttonExamples.sizesCode}
            sizesCodeHtml={sizesCodeHtml}
            iconCode={buttonExamples.iconCode}
            iconCodeHtml={iconCodeHtml}
          />
        )}

        {/* Dependencies and Registry Info */}
        <BlockDependencies
          dependencies={block.dependencies}
          registryDependencies={block.registryDependencies}
          className="mt-14"
        />

        {/* Previous and Next Block Navigation */}
        <BlockPagination prevBlock={adjacentBlocks.prev} nextBlock={adjacentBlocks.next} />
      </div>
    </>
  );
}
