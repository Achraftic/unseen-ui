"use client";

import Link from "next/link";
import { Component, LayoutTemplate, ArrowRight } from "lucide-react";
import { COMPONENTS_DATA, BLOCKS_DATA } from "./showcase-data";
import { SkeletonCard } from "./skeleton-card";

export default function SkeletonShowcase() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-border border-b pb-8 text-center md:text-left">
          <h2 className="font-semibold text-2xl text-foreground tracking-tight md:text-3xl">
            Components & Blocks
          </h2>
          <p className="mt-1.5 text-muted-foreground text-sm">
            Minimalist wireframe previews. Click any group to view source code and documentation.
          </p>
        </div>

        <div className="mt-10 space-y-16">
          {/* Section 1: Components (8 Items) */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <Component className="size-4 text-primary" />
              <h3 className="font-semibold text-foreground text-lg tracking-tight">
                UI Components
              </h3>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-medium font-mono text-primary text-xs">
                8 Items
              </span>
            </div>

            {/* 8-item Grid (3 columns on lg) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COMPONENTS_DATA.map((item) => (
                <SkeletonCard key={item.id} item={item} />
              ))}
            </div>

            {/* Centered Redirect Button */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/docs/button"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground text-xs shadow-xs transition hover:gap-3 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span>View More Components</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Section 2: Blocks & Templates (8 Items) */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <LayoutTemplate className="size-4 text-primary" />
              <h3 className="font-semibold text-foreground text-lg tracking-tight">
                Blocks & Templates
              </h3>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-medium font-mono text-primary text-xs">
                8 Items
              </span>
            </div>

            {/* 8-item Grid (3 columns on lg) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BLOCKS_DATA.map((item) => (
                <SkeletonCard key={item.id} item={item} />
              ))}
            </div>

            {/* Centered Redirect Button */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/docs/header"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground text-xs shadow-xs transition hover:gap-3 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span>View More Blocks</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
