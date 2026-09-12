import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { codeToHtml } from "shiki";
import { getAllBlocks, getBlock, getRelatedBlocks, getExploreMoreBlocks } from "@/lib/registry";

import {
  CliCommand,
  CopyButton,
  BlockPreviewWrapper,
  JsonLd,
  getBreadcrumbSchema,
  getComponentBlockSchema,
} from "@/components/site";
import { CategorySkeleton } from "@/components/skeletons/category-skeleton";
import { siteConfig } from "@/lib/site";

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
  const fullDescription = `${cleanDescription} Install into your Next.js project with one command: npx shadcn@latest add @shadow-ui/${block.name}.`;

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

  // Related blocks in the same category
  const related = getRelatedBlocks(block.category, block.name, 3);
  // Cross-category recommendations
  const exploreMore = getExploreMoreBlocks(block.category, block.name, 3);

  // Syntax highlight code on server
  const highlightedCode = await codeToHtml(block.code.trim(), {
    lang: "tsx",
    themes: {
      light: "github-light",
      dark: "github-dark-default",
    },
    defaultColor: false,
  });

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
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Breadcrumbs / Back navigation */}
        <div className="mb-6 flex items-center gap-2 text-muted-foreground text-xs">
          <Link
            href={`/${block.category}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            <ArrowLeft className="size-3.5" />
            <span className="capitalize">{block.category}</span>
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">{block.name}</span>
        </div>

        {/* Block Header */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
              {block.title}
            </h1>
            <span className="rounded-md border border-border bg-muted px-2.5 py-0.5 font-medium text-muted-foreground text-xs capitalize">
              {block.category}
            </span>
            {block.isNew && (
              <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-medium text-[10px] text-foreground uppercase tracking-wider">
                New
              </span>
            )}
          </div>
          <p className="max-w-2xl text-muted-foreground text-sm leading-relaxed">
            {block.description}
          </p>

          {/* CLI Install Box */}
          <CliCommand name={block.name} variant="box" className="mt-4" />
        </div>

        {/* Main Interactive Block View */}
        <div className="mt-8">
          <BlockPreviewWrapper block={block} codeHtml={highlightedCode} showDetailsLink={false} />
        </div>

        {/* Dependencies and Registry Info */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <h4 className="font-medium text-foreground text-xs uppercase tracking-wider">
              Registry Dependencies
            </h4>
            {block.registryDependencies.length > 0 ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {block.registryDependencies.map((dep) => (
                    <span
                      key={dep}
                      className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-muted-foreground text-xs">
                      {dep}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-1.5 font-mono text-xs">
                  <span className="truncate text-muted-foreground">
                    npx shadcn@latest add {block.registryDependencies.join(" ")}
                  </span>
                  <CopyButton
                    value={`npx shadcn@latest add ${block.registryDependencies.join(" ")}`}
                    variant="ghost"
                    size="icon"
                    className="size-6 shrink-0"
                  />
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-xs">None (self-contained)</p>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground text-xs uppercase tracking-wider">
              npm Dependencies
            </h4>
            {block.dependencies.length > 0 ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {block.dependencies.map((dep) => (
                    <span
                      key={dep}
                      className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-muted-foreground text-xs">
                      {dep}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-1.5 font-mono text-xs">
                  <span className="truncate text-muted-foreground">
                    npm install {block.dependencies.join(" ")}
                  </span>
                  <CopyButton
                    value={`npm install ${block.dependencies.join(" ")}`}
                    variant="ghost"
                    size="icon"
                    className="size-6 shrink-0"
                  />
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-xs">None</p>
            )}
          </div>
        </div>

        {/* Related Blocks in the same category */}
        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-6 font-medium text-foreground text-lg">More in {block.category}</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.name}
                  href={`/${rel.category}/${rel.name}`}
                  className="group preview-card flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200">
                  <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/40 transition-colors group-hover:bg-muted/60">
                    <CategorySkeleton name={rel.name} category={rel.category} />
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <span className="font-medium text-foreground text-xs group-hover:underline">
                      {rel.title}
                    </span>
                    <span className="text-[10px] text-muted-foreground">View →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Cross-Category Exploration */}
        {exploreMore.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-6 font-medium text-foreground text-lg">Explore other components</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {exploreMore.map((item) => (
                <Link
                  key={item.name}
                  href={`/${item.category}/${item.name}`}
                  className="group preview-card flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200">
                  <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/40 transition-colors group-hover:bg-muted/60">
                    <CategorySkeleton name={item.name} category={item.category} />
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium text-foreground text-xs group-hover:underline">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-muted-foreground capitalize">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">View →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
