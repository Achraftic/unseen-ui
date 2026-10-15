import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdjacentBlockItem } from "@/lib/registry";

export interface BlockPaginationProps {
  readonly prevBlock?: AdjacentBlockItem | null;
  readonly nextBlock?: AdjacentBlockItem | null;
  readonly className?: string;
}

export function BlockPagination({ prevBlock, nextBlock, className }: BlockPaginationProps) {
  if (!prevBlock && !nextBlock) return null;

  return (
    <nav
      aria-label="Component block navigation"
      className={cn(
        "mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}>
      {prevBlock ? (
        <Button
          asChild
          variant="ghost"
          size="lg"
          className="group h-auto flex-1 justify-start gap-3.5 rounded-2xl bg-card p-4 text-card-foreground shadow-none transition-colors hover:bg-muted sm:max-w-[320px]">
          <Link href={`/${prevBlock.category}/${prevBlock.name}`}>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-foreground">
              <ChevronLeft className="size-4" />
            </div>
            <div className="flex flex-col items-start gap-0.5 overflow-hidden text-left">
              <span className="text-[11px] text-muted-foreground capitalize">
                Previous • {prevBlock.category}
              </span>
              <span className="truncate font-medium text-foreground text-sm">
                {prevBlock.title}
              </span>
            </div>
          </Link>
        </Button>
      ) : (
        <div aria-hidden="true" className="hidden sm:block sm:max-w-[320px] sm:flex-1" />
      )}

      {nextBlock ? (
        <Button
          asChild
          variant="ghost"
          size="lg"
          className="group h-auto flex-1 justify-end gap-3.5 rounded-2xl bg-card p-4 text-card-foreground shadow-none transition-colors hover:bg-muted sm:ml-auto sm:max-w-[320px]">
          <Link href={`/${nextBlock.category}/${nextBlock.name}`}>
            <div className="flex flex-col items-end gap-0.5 overflow-hidden text-right">
              <span className="text-[11px] text-muted-foreground capitalize">
                Next • {nextBlock.category}
              </span>
              <span className="truncate font-medium text-foreground text-sm">
                {nextBlock.title}
              </span>
            </div>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground">
              <ChevronRight className="size-4" />
            </div>
          </Link>
        </Button>
      ) : (
        <div aria-hidden="true" className="hidden sm:block sm:max-w-[320px] sm:flex-1" />
      )}
    </nav>
  );
}
