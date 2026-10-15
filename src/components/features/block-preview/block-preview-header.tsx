"use client";

import Link from "next/link";
import type { BlockData } from "@/lib/registry";

export interface BlockPreviewHeaderProps {
  readonly block: BlockData;
  readonly showDetailsLink?: boolean;
}

export function BlockPreviewHeader({ block, showDetailsLink = true }: BlockPreviewHeaderProps) {
  return (
    <div className="relative inline-flex items-center">
      {showDetailsLink ? (
        <Link
          href={`/${block.category}/${block.name}`}
          className="font-medium text-base text-foreground underline-offset-4 hover:underline">
          {block.title}
        </Link>
      ) : (
        <h3 className="font-medium text-foreground text-lg">{block.title}</h3>
      )}
      {block.isNew && (
        <span className="absolute -top-1.5 left-full ml-2 whitespace-nowrap rounded-full border border-border bg-muted/60 px-2 py-0.5 font-medium text-[10px] text-foreground uppercase tracking-wide">
          New
        </span>
      )}
    </div>
  );
}

export default BlockPreviewHeader;
