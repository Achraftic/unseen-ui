import type * as React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DocsSidebar } from "./docs-sidebar";
import { MobileDocsNav } from "./mobile-docs-nav";
import type { CategorySummary } from "@/lib/registry";
import { MobileNav } from "../navigation";
import { Logo } from "../brand";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export interface DocsShellProps {
  readonly categories: CategorySummary[];
  readonly children: React.ReactNode;
}

export function DocsShell({ categories, children }: DocsShellProps) {
  return (
    <SidebarProvider defaultOpen={true} className="min-h-[calc(100vh-3rem)] w-full">
      <div className="flex lg:min-h-[calc(100vh-3rem)] w-full flex-col lg:gap-4 px-4 lg:flex-row">
        <div className="lg:hidden flex justify-between py-4">
 <Link
        href="/"
        className="flex items-center gap-2.5 font-medium text-foreground text-sm tracking-tight">
        <Logo className="size-5 text-foreground" aria-hidden="true" />
        <span>{siteConfig.name}</span>
      </Link>
        <MobileNav categories={categories}/>
        </div>


        {/* Desktop Sticky Sidebar (Full Screen Remaining Height with Inner Scroll Auto & Hidden Scrollbar) */}
        <aside className="no-scrollbar sticky top-0 hidden h-screen w-60 shrink-0 overflow-hidden backdrop-blur-xs scrollbar-none lg:block [&::-webkit-scrollbar]:hidden">
          <DocsSidebar categories={categories} />
        </aside>

        {/* Fluid Main Content Container (No Max Width Restriction) */}
        <div className="inset-shadow-sm inset-shadow-white w-full min-w-0 flex-1 rounded-3xl bg-muted/20 px-6 py-6 sm:px-8 sm:py-8 lg:px-12 mt-4 dark:inset-shadow-accent dark:inset-shadow-xs">
          {children}
        </div>
      </div>
    </SidebarProvider>
  );
}

export default DocsShell;
