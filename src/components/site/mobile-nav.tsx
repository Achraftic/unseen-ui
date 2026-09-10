"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Layers, Box, FileText, LayoutTemplate, ExternalLink } from "lucide-react";
import Logo from "@/components/core/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site";
import type { SearchCategoryItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface MobileNavProps {
  readonly categories?: SearchCategoryItem[];
}

export function MobileNav({ categories }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  // Close sheet on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground hover:text-foreground md:hidden"
          title="Open menu">
          <Menu className="size-4.5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="flex flex-col gap-0 p-0 sm:max-w-xs">
        {/* Header with Logo */}
        <SheetHeader className="border-b border-border p-4 text-left">
          <SheetTitle asChild>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
              <Logo className="size-5 text-foreground" />
              <span>{siteConfig.name}</span>
            </Link>
          </SheetTitle>
        </SheetHeader>

        {/* Scrollable Nav Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Main Links */}
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === "/"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              )}>
              <Box className="size-4" />
              <span>Blocks</span>
            </Link>

            <Link
              href="/templates"
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname.startsWith("/templates")
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              )}>
              <LayoutTemplate className="size-4" />
              <span>Templates</span>
            </Link>

            <Link
              href="/docs"
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname.startsWith("/docs")
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              )}>
              <FileText className="size-4" />
              <span>Documentation</span>
            </Link>
          </div>

          {/* Categories Section */}
          {categories && categories.length > 0 && (
            <div className="space-y-2">
              <div className="px-3 text-[11px] font-medium tracking-wider uppercase text-muted-foreground">
                Categories
              </div>
              <div className="grid grid-cols-2 gap-1">
                {categories.map((cat) => {
                  const isActive =
                    pathname === `/${cat.name}` || pathname.startsWith(`/${cat.name}/`);

                  return (
                    <Link
                      key={cat.name}
                      href={`/${cat.name}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors",
                        isActive
                          ? "bg-accent font-medium text-foreground"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                      )}>
                      <span className="truncate">{cat.title}</span>
                      <span className="text-[10px] text-muted-foreground">{cat.count}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <div className="flex items-center justify-between">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <span>GitHub</span>
              <ExternalLink className="size-3" />
            </Link>
            <Link
              href={siteConfig.links.shadcn}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <span>shadcn/ui</span>
              <ExternalLink className="size-3" />
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
