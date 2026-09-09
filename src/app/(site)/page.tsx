import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { getAllBlocks, getCategories } from "@/lib/registry";
import { CategoryGallery } from "@/components/site/category-gallery";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const blocks = getAllBlocks();
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
      {/* Gallery Header */}
      <div className="mb-12 space-y-4">
       

        <h1 className="font-medium text-4xl tracking-tight text-foreground ">
          Component Groups & Block Registry
        </h1>

        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base leading-relaxed">
          Select a component category below to view all related blocks with live interactive previews, server-rendered source code, and shadcn CLI installation commands.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <Button size="sm" asChild>


          <Link
            href="/docs/quick-start"
            className=""
            >
            <span>CLI Setup Guide</span>
            <ArrowRight className="size-3.5" />
          </Link>
            </Button>
   <Button size="sm" variant="ghost">
          <Link
            href="/docs"
            className=""
          >
            Documentation
          </Link>
          </Button>
        </div>
      </div>

      {/* Grouped Category Showcase */}
      <CategoryGallery categories={categories} blocks={blocks} />
    </div>
  );
}
