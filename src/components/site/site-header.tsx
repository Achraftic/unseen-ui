import Link from "next/link";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";
import { GitHubDark } from "developer-icons";
import { siteConfig } from "@/lib/site";
import type { SearchBlockItem, SearchCategoryItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface SiteHeaderProps {
  readonly className?: string;
  readonly searchData?: {
    categories: SearchCategoryItem[];
    blocks: SearchBlockItem[];
  };
}

export function SiteHeader({ className, searchData }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md",
        className,
      )}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-1.5 md:gap-0">
          <MobileNav categories={searchData?.categories} />
          <MainNav categories={searchData?.categories} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {searchData && (
            <SearchDialog
              categories={searchData.categories}
              blocks={searchData.blocks}
            />
          )}

          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Repository"
            className="hidden font-medium text-muted-foreground text-xs hover:text-foreground sm:block">
            <GitHubDark className="size-4 dark:invert" />
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
