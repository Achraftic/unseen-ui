import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { getAllBlocks, getCategories } from "@/lib/registry";
import { CategoryGallery } from "@/components/site/category-gallery";

export default function HomePage() {
  const blocks = getAllBlocks();
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
      {/* Gallery Header */}
      <div className="mb-12 space-y-4">
       

        <h1 className="font-medium text-3xl tracking-tight text-foreground sm:text-5xl">
          Component Groups & Block Registry
        </h1>

        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base leading-relaxed">
          Select a component category below to view all related blocks with live interactive previews, server-rendered source code, and shadcn CLI installation commands.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/docs/quick-start"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
          >
            <span>CLI Setup Guide</span>
            <ArrowRight className="size-3.5" />
          </Link>
          <span className="text-muted-foreground/40">•</span>
          <Link
            href="/docs"
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Documentation
          </Link>
        </div>
      </div>

      {/* Grouped Category Showcase */}
      <CategoryGallery categories={categories} blocks={blocks} />
    </div>
  );
}
