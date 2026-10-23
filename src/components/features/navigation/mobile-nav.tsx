"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Box, FileText, LayoutTemplate, Smile, ExternalLink } from "lucide-react";
import Logo from "@/components/features/brand/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerHandle,
} from "@/components/ui/drawer";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DocsSidebar } from "@/components/features/docs/docs-sidebar";
import { siteConfig } from "@/lib/site";
import { getCategories, type SearchCategoryItem, type CategorySummary } from "@/lib/registry";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";

export interface MobileNavProps {
  readonly categories?: SearchCategoryItem[];
}

export function MobileNav({ categories = [] }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  // Close navigation on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Get full CategorySummary items (with blocks list) for DocsSidebar
  const docsCategories: CategorySummary[] = React.useMemo(() => {
    return getCategories();
  }, []);

  // Determine if user is in documentation / component block route:
  // e.g., /docs, /docs/*, or /[category]/[name]
  const isDocRoute = React.useMemo(() => {
    if (!pathname) return false;
    if (pathname === "/docs" || pathname.startsWith("/docs/")) return true;
    if (pathname === "/doc" || pathname.startsWith("/doc/")) return true;

    // Component detail pages: /<category>/<name> (two path segments, e.g., /buttons/button-01)
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return false;
    if (segments[0] === "templates" || segments[0] === "dotmates" || segments[0] === "changelog") {
      return false;
    }
    if (segments.length >= 2) return true;
    if (
      categories.some((c) => c.name.toLowerCase() === segments[0].toLowerCase()) ||
      docsCategories.some((c) => c.name.toLowerCase() === segments[0].toLowerCase())
    ) {
      return true;
    }
    return false;
  }, [pathname, categories, docsCategories]);

  // Close drawer/sheet on resize when crossing the corresponding desktop breakpoint
  React.useEffect(() => {
    const handleResize = () => {
      const breakpoint = isDocRoute ? 1024 : 768;
      if (window.innerWidth >= breakpoint) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isDocRoute]);

  // When inside the doc experience, open a bottom Drawer with swipe handle
  // Trigger is lg:hidden to sync with the desktop sidebar (which is hidden below lg)
  if (isDocRoute) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open documentation menu"
            aria-expanded={open}
            className="size-8 text-muted-foreground hover:text-foreground lg:hidden">
            <Menu className="size-4.5" aria-hidden="true" />
          </Button>
        </DrawerTrigger>

        <DrawerContent className="max-h-[85vh] p-0">
          <DrawerHandle />

          <DrawerHeader className="border-border/70 border-b p-4 text-left">
            <div className="mx-auto flex w-full max-w-2xl items-center justify-between">
              <DrawerTitle asChild>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
                  <Logo className="size-5 text-foreground" aria-hidden="true" />
                  <span>{siteConfig.name} Docs</span>
                </Link>
              </DrawerTitle>
              <DrawerDescription className="sr-only">
                Documentation navigation menu
              </DrawerDescription>
            </div>
          </DrawerHeader>

          <div className="no-scrollbar flex h-[calc(85vh-7rem)] flex-col overflow-hidden px-2 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="no-scrollbar mx-auto flex h-full min-h-0 w-full max-w-2xl flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <SidebarProvider className="flex h-full min-h-0 w-full flex-col">
                <DocsSidebar categories={docsCategories} onNavigate={() => setOpen(false)} />
              </SidebarProvider>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  // Standard Sheet menu for marketing pages (home, changelog, templates, dotmates, etc.)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open navigation menu"
          aria-expanded={open}
          className="size-8 text-muted-foreground hover:text-foreground md:hidden">
          <Menu className="size-4.5" aria-hidden="true" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="flex flex-col gap-0 p-0 sm:max-w-xs">
        {/* Header with Logo */}
        <SheetHeader className="border-border border-b p-4 text-left">
          <SheetTitle asChild>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
              <Logo className="size-5 text-foreground" aria-hidden="true" />
              <span>{siteConfig.name}</span>
            </Link>
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation menu</SheetDescription>
        </SheetHeader>

        {/* Scrollable Nav Items */}
        <div className="flex-1 space-y-6 overflow-y-auto p-4">
          {/* Main Links */}
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              const Icon =
                item.href === "/"
                  ? Box
                  : item.href.startsWith("/dotmates")
                    ? Smile
                    : item.href.startsWith("/templates")
                      ? LayoutTemplate
                      : FileText;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2 font-medium text-sm transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                  )}>
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4" aria-hidden="true" />
                    <span>{item.name}</span>
                  </div>
                  {item.status && <Badge variant="info">{item.status}</Badge>}
                </Link>
              );
            })}
          </div>

          {/* Categories Section */}
          {categories && categories.length > 0 && (
            <div className="space-y-2">
              <div className="px-3 font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
                Categories
              </div>
              <div className="grid grid-cols-2 gap-1">
                {categories
                  .filter((cat) => cat.name !== "dotmates")
                  .map((cat) => {
                    const isActive =
                      pathname === `/${cat.name}` || pathname.startsWith(`/${cat.name}/`);

                    return (
                      <Link
                        key={cat.name}
                        href={`/${cat.name}`}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors",
                          isActive
                            ? "bg-accent font-medium text-accent-foreground"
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
        <div className="border-border border-t p-4">
          <div className="flex items-center justify-between">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-muted-foreground text-xs hover:text-foreground">
              <span>GitHub</span>
              <ExternalLink className="size-3" />
            </Link>
            <Link
              href={siteConfig.links.shadcn}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-muted-foreground text-xs hover:text-foreground">
              <span>shadcn/ui</span>
              <ExternalLink className="size-3" />
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNav;
