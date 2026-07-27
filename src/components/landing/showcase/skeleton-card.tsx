"use client";

import Link from "next/link";
import type { ComponentGroupItem } from "./showcase-data";
import { WireframeRenderer } from "./wireframes/wireframe-renderer";

export function SkeletonCard({ item }: { item: ComponentGroupItem }) {
  return (
    <Link
      href={item.href}
      className="group relative flex flex-col justify-between rounded-xl border border-border bg-card px-10 py-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <div>
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <h3 className="font-medium text-foreground text-sm transition-colors group-hover:text-primary">
            {item.title}
          </h3>
        </div>

        {/* Modular Wireframe Container */}
        <div className="my-2">
          <WireframeRenderer id={item.id} />
        </div>
      </div>
    </Link>
  );
}
