import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";
import { GithubStarButton } from "./github-star-button";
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
    <header className={cn("sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md", className)}>
      <div className="mx-auto flex h-12 items-center justify-between px-2 sm:px-6">
        <div className="flex items-center gap-1.5">
          <MobileNav categories={searchData?.categories} />
          <MainNav categories={searchData?.categories} />
        </div>

        <div className="flex items-center gap-2 *:bg-card! *:font-medium md:gap-2 lg:gap-3">
          {searchData && (
            <SearchDialog categories={searchData.categories} blocks={searchData.blocks} />
          )}

          {/* <GithubStarButton /> */}

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
