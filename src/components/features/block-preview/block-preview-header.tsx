"use client";

import Link from "next/link";
import type { BlockData } from "@/lib/registry";
import MyBadge from "@/components/shared/my-badge";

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
          className="text-foreground text-base font-medium underline-offset-4 hover:underline">
          {block.title}
        </Link>
      ) : (
        <h3 className="text-foreground text-lg font-medium">{block.title}</h3>
      )}
      {block.isNew && <MyBadge variant="info">New</MyBadge>}
    </div>
  );
}

export default BlockPreviewHeader;
