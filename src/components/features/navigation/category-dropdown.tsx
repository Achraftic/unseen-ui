"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { SearchCategoryItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface CategoryDropdownProps {
  readonly categories: SearchCategoryItem[];
}

export function CategoryDropdown({ categories }: CategoryDropdownProps) {
  const pathname = usePathname();
  const filteredCategories = React.useMemo(
    () => categories.filter((cat) => cat.name !== "dotmates"),
    [categories],
  );

  const isCategoryActive = filteredCategories.some(
    (cat) => pathname === `/${cat.name}` || pathname.startsWith(`/${cat.name}/`),
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-auto cursor-pointer py-1 font-normal text-sm transition-colors hover:bg-transparent",
            isCategoryActive
              ? "font-medium text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}>
          <span>Categories</span>
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[320px] rounded-lg p-2">
        <DropdownMenuGroup className="grid grid-cols-2 gap-0.5">
          {filteredCategories.map((cat) => (
            <DropdownMenuItem key={cat.name} asChild className="cursor-pointer">
              <Link
                href={`/${cat.name}`}
                className="flex items-center justify-between rounded-md px-2 py-1.5 text-foreground text-xs hover:bg-accent hover:text-accent-foreground">
                <span className="truncate">{cat.title}</span>
                <span className="text-[10px] text-muted-foreground">{cat.count}</span>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
