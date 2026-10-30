"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Box,
  FileText,
  LayoutTemplate,
  Smile,
  ExternalLink,
  PanelBottom,
} from "lucide-react";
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
import { Drawer, DrawerContent, DrawerTrigger, DrawerHandle } from "@/components/ui/drawer";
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
            variant="toolbar"
            size="icon-sm"
            aria-label="Open documentation menu"
            aria-expanded={open}
            className="lg:hidden">
            <PanelBottom aria-hidden="true" />
          </Button>
        </DrawerTrigger>

        <DrawerContent className="max-h-[85vh] p-0">
          <DrawerHandle />
          <div className="no-scrollbar flex h-[calc(85vh-7rem)] scrollbar-none flex-col overflow-hidden px-2 pb-4 [&::-webkit-scrollbar]:hidden">
            <div className="no-scrollbar mx-auto flex h-full min-h-0 w-full max-w-2xl scrollbar-none flex-col [&::-webkit-scrollbar]:hidden">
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
          className="text-muted-foreground hover:text-foreground size-8 md:hidden">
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
              className="text-foreground flex items-center gap-2.5 text-sm font-medium tracking-tight">
              <Logo className="text-foreground size-5" aria-hidden="true" />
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
                    "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground inset-control-shadow"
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
              <div className="text-muted-foreground px-3 text-[11px] font-medium tracking-wider uppercase">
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
                            ? "bg-accent text-accent-foreground inset-control-shadow font-medium"
                            : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                        )}>
                        <span className="truncate">{cat.title}</span>
                        <span className="text-muted-foreground text-[10px]">{cat.count}</span>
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
              className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 text-xs">
              <span>GitHub</span>
              <ExternalLink className="size-3" />
            </Link>
            <Link
              href={siteConfig.links.shadcn}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 text-xs">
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
