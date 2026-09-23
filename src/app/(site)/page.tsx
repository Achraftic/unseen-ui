import Link from "next/link";
import { getAllBlocks, getCategories } from "@/lib/registry";
import { Button } from "@/components/ui/button";
import { PrimaryButton } from "@/components/core/primary-btn";
import { React, ShadcnUI, TailwindCSS, NextJs } from "developer-icons";
import { cn } from "cn";
import {
  CategoryGallery,
  DotGrid,
  JsonLd,
  getWebSiteSchema,
  getOrganizationSchema,
  getRegistryApplicationSchema,
} from "@/components/site";
import { SecondaryButton } from "@/components/core";

const icons = [ShadcnUI, NextJs, React, TailwindCSS];

export default function HomePage() {
  const blocks = getAllBlocks();
  const categories = getCategories();

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [getWebSiteSchema(), getOrganizationSchema(), getRegistryApplicationSchema()],
  };

  return (
    <>
      <JsonLd data={homeStructuredData} />
      <div className="relative min-h-screen overflow-hidden">
        {/* Architectural interactive DotGrid background */}
        <DotGrid
          gap={26}
          dotSize={2}
          proximity={130}
          className="absolute inset-x-0 -top-14 h-full w-full"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
          {/* Gallery Header */}
          <div className="mb-12 space-y-3">
            <div className="flex items-center gap-1.5 pt-2 pb-1">
              {icons.map((Icon, i) => {
                const offsets = [1, -4, -4, 2];
                const yOffset = offsets[i] ?? 0;
                return (
                  <span
                    key={i}
                    style={{ transform: `translateY(${yOffset}px)` }}
                    className={cn(
                      "inset-shadow-foreground/4 inset-shadow-sm flex size-7 items-center gap-1 rounded-lg bg-muted p-1.5 sm:size-8 dark:inset-shadow-foreground/30 dark:shadow-foreground/10 transition-transform",
                    )}>
                    <Icon className={i === 0 ? "dark:invert" : ""} />
                  </span>
                );
              })}
            </div>
            <h1 className="font-medium text-2xl text-shadow-shadow-lg text-foreground tracking-tight sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-br from-foreground  via-foreground/70 to-muted ">
              Things I designed when standard UI felt flat
            </h1>

            <p className="max-w-xl text-muted-foreground text-sm leading-relaxed sm:text-base">
              Not a giant design system, just my own shelf of blocks. Built to look sharp, feel
              right, and drop cleanly into your project with full source code.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <PrimaryButton size="sm" asChild>
                <Link href="/docs/quick-start">See the Pieces</Link>
              </PrimaryButton>
              <div className="relative">
                <div className="absolute -bottom-8 left-1/2 z-20 flex w-max -translate-x-2 items-start gap-1 text-muted-foreground select-none pointer-events-none">
                  {/* Organic hand-drawn curved arrow pointing up-left towards button */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5 -scale-x-100 text-muted-foreground/80 -rotate-12 transition-transform"
                  >
                    <path d="M14 44 C 24 38, 38 28, 46 16" />
                    <path d="M38 14 L 47 16 L 48 25" />
                  </svg>
                  <span className="font-handwriting text-lg text-muted-foreground tracking-wide -rotate-2 select-none">
                    how it works
                  </span>
                </div>
                <SecondaryButton size="sm" asChild>
                  <Link href="/docs">Documentation</Link>
                </SecondaryButton>
              </div>
            </div>
          </div>

          {/* Grouped Category Showcase */}
          <CategoryGallery categories={categories} blocks={blocks} />
        </div>
      </div>
    </>
  );
}
