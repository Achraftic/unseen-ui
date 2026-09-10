import Link from "next/link";
import { getAllBlocks, getCategories } from "@/lib/registry";
import { CategoryGallery } from "@/components/site/category-gallery";
import { Button } from "@/components/ui/button";
import { PrimaryButton } from "@/components/core/primary-btn";
import { React, ShadcnUI, TailwindCSS, NextJs } from "developer-icons";
import { cn } from "cn";
import {
  JsonLd,
  getWebSiteSchema,
  getOrganizationSchema,
  getRegistryApplicationSchema,
} from "@/components/site/json-ld";

const icons = [ShadcnUI, NextJs, React, TailwindCSS];

export default function HomePage() {
  const blocks = getAllBlocks();
  const categories = getCategories();

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteSchema(),
      getOrganizationSchema(),
      getRegistryApplicationSchema(),
    ],
  };

  return (
    <>
      <JsonLd data={homeStructuredData} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        {/* Gallery Header */}
        <div className="mb-12 space-y-4">
          <div className="flex gap-1.5">
            {icons.map((Icon, i) => (
              <span
                key={i}
                className={cn(
                  "inset-shadow-foreground/4 inset-shadow-sm flex size-7 items-center gap-1 rounded-lg bg-muted p-1.5 sm:size-8 dark:inset-shadow-foreground/30 dark:shadow-foreground/10",
                )}>
                <Icon className={i === 0 ? "dark:invert" : ""} />
              </span>
            ))}
          </div>
          <h1 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl md:text-4xl">
            Production-ready blocks for Next.js
          </h1>

          <p className="max-w-xl text-muted-foreground text-sm leading-relaxed sm:text-base">
            Clean, accessible UI components with live previews and one-command shadcn CLI
            installation.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <PrimaryButton size="sm" asChild>
              <Link href="/docs/quick-start">Browse Blocks</Link>
            </PrimaryButton>
            <Button size="sm" variant="ghost" asChild>
              <Link href="/docs">Documentation</Link>
            </Button>
          </div>
        </div>

        {/* Grouped Category Showcase */}
        <CategoryGallery categories={categories} blocks={blocks} />
      </div>
    </>
  );
}
