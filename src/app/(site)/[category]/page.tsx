import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { codeToHtml } from "shiki";
import { getCategories, getCategory, getBlocksByCategory } from "@/lib/registry";
import { BlockPreviewWrapper } from "@/components/site/block-preview-wrapper";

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

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Category Not Found" };

  return {
    title: `${cat.title} Blocks`,
    description: `Browse pre-built ${cat.title} UI blocks with live previews and copy-paste code.`,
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
    })
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to all component groups</span>
        </Link>
      </div>

      {/* Category Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <h1 className="font-medium text-3xl tracking-tight text-foreground sm:text-4xl capitalize">
            {cat.title}
          </h1>
          <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
            {cat.count} {cat.count === 1 ? "block" : "blocks"}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground max-w-xl">
          Pre-built, responsive {cat.title.toLowerCase()} components for your application. Includes live preview, source code, and shadcn CLI install commands.
        </p>
      </div>

      {/* Category Blocks Stream */}
      <div className="space-y-20">
        {highlightedBlocks.map(({ block, html }) => (
          <div key={block.name} className="space-y-4 scroll-mt-20" id={block.name}>
            <BlockPreviewWrapper
              block={block}
              codeHtml={html}
              showDetailsLink={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
