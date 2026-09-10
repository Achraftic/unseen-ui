"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/core/logo";
import { CategoryDropdown } from "./category-dropdown";
import { siteConfig } from "@/lib/site";
import type { SearchCategoryItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface MainNavProps {
  readonly categories?: SearchCategoryItem[];
}

export function MainNav({ categories }: MainNavProps) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-5 md:gap-7">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
        <Logo className="size-5 text-foreground" />
        <span>{siteConfig.name}</span>
      </Link>

      <nav className="hidden md:flex items-center gap-1 sm:gap-1.5 text-sm">
        <Link
          href="/"
          className={cn(
            "px-2.5 py-1 rounded-md transition-colors",
            pathname === "/"
              ? "font-medium text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}>
          Blocks
        </Link>

        {categories && categories.length > 0 && (
          <CategoryDropdown categories={categories} />
        )}

        <Link
          href="/templates"
          className={cn(
            "px-2.5 py-1 rounded-md transition-colors",
            pathname.startsWith("/templates")
              ? "font-medium text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}>
          Templates
        </Link>

        <Link
          href="/docs"
          className={cn(
            "px-2.5 py-1 rounded-md transition-colors",
            pathname.startsWith("/docs")
              ? "font-medium text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}>
          Docs
        </Link>
      </nav>
    </div>
  );
}
