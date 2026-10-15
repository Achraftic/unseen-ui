"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { BlockData } from "@/lib/registry";

export interface BlockPreviewHeaderProps {
  readonly block: BlockData;
  readonly showDetailsLink?: boolean;
}

export function BlockPreviewHeader({ block, showDetailsLink = true }: BlockPreviewHeaderProps) {
  return (
    <div className="inline-flex items-center gap-2">
      {showDetailsLink ? (
        <Link
          href={`/${block.category}/${block.name}`}
          className="font-medium text-base text-foreground underline-offset-4 hover:underline">
          {block.title}
        </Link>
      ) : (
        <h3 className="font-medium text-foreground text-lg">{block.title}</h3>
      )}
      {block.isNew && <Badge variant="info">New</Badge>}
    </div>
  );
}

export default BlockPreviewHeader;
