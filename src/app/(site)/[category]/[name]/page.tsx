import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { codeToHtml } from "shiki";
import {
  getAllBlocks,
  getBlock,
  getRelatedBlocks,
} from "@/lib/registry";
import { BlockPreviewWrapper } from "@/components/site/block-preview-wrapper";
import { CopyButton } from "@/components/site/copy-button";
import { CliCommand } from "@/components/site/cli-command";
import { CategorySkeleton } from "@/components/skeletons/category-skeleton";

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

export async function generateMetadata({
  params,
}: BlockPageProps): Promise<Metadata> {
  const { name } = await params;
  const block = getBlock(name);
  if (!block) return { title: "Block Not Found" };

  return {
    title: `${block.title} — ${block.category}`,
    description: block.description,
  };
}

export default async function BlockDetailPage({ params }: BlockPageProps) {
  const { category, name } = await params;
  const block = getBlock(name);

  if (!block || block.category.toLowerCase() !== category.toLowerCase()) {
    notFound();
  }

  // Related blocks in the same category
  const related = getRelatedBlocks(block.category, block.name, 3);

  // Syntax highlight code on server
  const highlightedCode = await codeToHtml(block.code.trim(), {
    lang: "tsx",
    themes: {
      light: "github-light",
      dark: "github-dark-default",
    },
    defaultColor: false,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Breadcrumbs / Back navigation */}
      <div className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
        <Link
          href={`/${block.category}`}
          className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span className="capitalize">{block.category}</span>
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">
          {block.name}
        </span>
      </div>

      {/* Block Header */}
      <div className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-medium text-3xl tracking-tight text-foreground sm:text-4xl">
            {block.title}
          </h1>
          <span className="rounded-md border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground capitalize">
            {block.category}
          </span>
        </div>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          {block.description}
        </p>

        {/* CLI Install Box */}
        <CliCommand name={block.name} variant="box" className="mt-4" />
      </div>

      {/* Main Interactive Block View */}
      <div className="mt-8">
        <BlockPreviewWrapper
          block={block}
          codeHtml={highlightedCode}
          showDetailsLink={false}
        />
      </div>

      {/* Dependencies and Registry Info */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <h4 className="font-medium text-xs text-foreground uppercase tracking-wider">
            Registry Dependencies
          </h4>
          {block.registryDependencies.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {block.registryDependencies.map((dep) => (
                <span
                  key={dep}
                  className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground"
                >
                  {dep}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">None (self-contained)</p>
          )}
        </div>

        <div className="space-y-2">
          <h4 className="font-medium text-xs text-foreground uppercase tracking-wider">
            npm Dependencies
          </h4>
          {block.dependencies.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {block.dependencies.map((dep) => (
                <span
                  key={dep}
                  className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground"
                >
                  {dep}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">None</p>
          )}
        </div>
      </div>

      {/* Related Blocks in the same category */}
      {related.length > 0 && (
        <div className="mt-16">
          <h3 className="mb-6 font-medium text-lg text-foreground">
            More in {block.category}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.name}
                href={`/${rel.category}/${rel.name}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-foreground/30"
              >
                <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/40 transition-colors group-hover:bg-muted/60">
                  <CategorySkeleton name={rel.name} category={rel.category} />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="font-medium text-xs text-foreground group-hover:underline">
                    {rel.title}
                  </span>
                  <span className="text-[10px] text-muted-foreground">View →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
