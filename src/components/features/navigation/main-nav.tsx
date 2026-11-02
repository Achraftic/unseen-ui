"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CategoryDropdown } from "./category-dropdown";
import type { SearchCategoryItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

import { type NavItem, navItems } from "@/lib/nav";
import { BrandLogo } from "@/components/core/brand-logo";
import MyBadge from "@/components/shared/my-badge";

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
      <BrandLogo />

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
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground",
                )}>
                <span>{item.name}</span>
                {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                {item.status && (
                  <MyBadge variant="info" className="absolute -top-3 -right-2">
                    {item.status}
                  </MyBadge>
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
