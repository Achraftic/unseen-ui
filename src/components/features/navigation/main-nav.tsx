"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/features/brand/logo";
import { CategoryDropdown } from "./category-dropdown";
import { siteConfig } from "@/lib/site";
import type { SearchCategoryItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

import { type NavItem, navItems } from "@/lib/nav";

export type { NavItem };
export { navItems };

export interface MainNavProps {
  readonly categories?: SearchCategoryItem[];
  readonly items?: readonly NavItem[];
}

export function MainNav({ categories, items = navItems }: MainNavProps) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-5 md:gap-2 lg:gap-7">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
        <Logo className="size-5 text-foreground" aria-hidden="true" />
        <span>{siteConfig.name}</span>
      </Link>

      <nav
        aria-label="Main Navigation"
        className="hidden items-center gap-1 text-sm sm:gap-1 md:flex">
        {items.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <React.Fragment key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm transition-colors",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}>
                <span>{item.name}</span>
                {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                {item.status && (
                  <span
                    data-disabled="true"
                    className="absolute -top-2 -right-2 inline-flex items-center rounded-md border border-border bg-accent px-1.5 py-0.5 font-medium text-[10px] text-accent-foreground leading-none dark:border-primary dark:bg-primary dark:text-primary-foreground">
                    {item.status}
                  </span>
                )}
              </Link>

              {item.href === "/" && categories && categories.length > 0 && (
                <CategoryDropdown categories={categories} />
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
}
