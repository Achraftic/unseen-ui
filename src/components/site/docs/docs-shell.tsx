import type * as React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DocsSidebar } from "./docs-sidebar";
import { MobileDocsNav } from "./mobile-docs-nav";
import type { CategorySummary } from "@/lib/registry";

export interface DocsShellProps {
  readonly categories: CategorySummary[];
  readonly children: React.ReactNode;
}

export function DocsShell({ categories, children }: DocsShellProps) {
  return (
    <SidebarProvider defaultOpen={true} className="min-h-[calc(100vh-3.5rem)] w-full">
      <div className="flex min-h-[calc(100vh-3.5rem)] w-full">
        {/* Desktop Sticky Sidebar (Full Screen Remaining Height with Inner Scroll Auto & Hidden Scrollbar) */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-r border-sidebar-border/60 bg-sidebar/30 backdrop-blur-xs lg:block xl:w-72">
          <DocsSidebar categories={categories} />
        </aside>

        {/* Fluid Main Content Container (No Max Width Restriction) */}
        <div className="flex-1 min-w-0 w-full px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
          {/* Mobile Navigation Trigger Bar */}
          <div className="mb-6 lg:hidden">
            <MobileDocsNav categories={categories} />
          </div>

          {children}
        </div>
      </div>
    </SidebarProvider>
  );
}

export default DocsShell;
