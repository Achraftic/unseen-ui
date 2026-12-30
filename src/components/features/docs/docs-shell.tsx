import type * as React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DocsSidebar } from "./docs-sidebar";
import type { CategorySummary } from "@/lib/registry";
import { MobileNav } from "../navigation";
import Logo from "../brand/logo";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export interface DocsShellProps {
  readonly categories: CategorySummary[];
  readonly children: React.ReactNode;
}

export function DocsShell({ categories, children }: DocsShellProps) {
  return (
    <SidebarProvider defaultOpen={true} className="min-h-[calc(100vh-3rem)] w-full">
      <div className="flex w-full flex-col px-4 lg:min-h-[calc(100vh-3rem)] lg:flex-row lg:gap-4">
        <div className="flex justify-between py-4 lg:hidden">
          <Link
            href="/"
            className="text-foreground flex items-center gap-2.5 text-sm font-medium tracking-tight">
            <Logo className="text-foreground size-5" aria-hidden="true" />
            <span>{siteConfig.name}</span>
          </Link>
          <MobileNav categories={categories} />
        </div>

        {/* Desktop Sticky Sidebar (Full Screen Remaining Height with Inner Scroll Auto & Hidden Scrollbar) */}
        <aside className="no-scrollbar sticky top-0 hidden h-screen w-60 shrink-0 scrollbar-none overflow-hidden backdrop-blur-xs lg:block [&::-webkit-scrollbar]:hidden">
          <DocsSidebar categories={categories} />
        </aside>

        {/* Fluid Main Content Container (No Max Width Restriction) */}
        <div className="bg-muted/20 dark:inset-shadow-accent mt-4 w-full min-w-0 flex-1 rounded-2xl px-5 py-5 inset-shadow-sm inset-shadow-white sm:rounded-3xl sm:px-8 sm:py-8 lg:px-12 dark:inset-shadow-xs">
          {children}
        </div>
      </div>
    </SidebarProvider>
  );
}

export default DocsShell;
