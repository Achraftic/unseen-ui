import type * as React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DocsSidebar } from "./docs-sidebar";
import type { CategorySummary } from "@/lib/registry";

export interface DocsShellProps {
  readonly categories: CategorySummary[];
  readonly children: React.ReactNode;
}

export function DocsShell({ categories, children }: DocsShellProps) {
  return (
    <SidebarProvider defaultOpen={true} className="min-h-[calc(100vh-3rem)] w-full">
      <div className="flex min-h-[calc(100vh-3rem)] w-full gap-4 px-4 sm:px-6">
        {/* Desktop Sticky Sidebar (Full Screen Remaining Height with Inner Scroll Auto & Hidden Scrollbar) */}
        <aside className="no-scrollbar sticky top-12 flex hidden h-[calc(100vh-3rem)] w-60 shrink-0 flex-col overflow-hidden backdrop-blur-xs [scrollbar-width:none] lg:block [&::-webkit-scrollbar]:hidden">
          <DocsSidebar categories={categories} />
        </aside>

        {/* Fluid Main Content Container (No Max Width Restriction) */}
        <div className="inset-shadow-sm inset-shadow-white w-full min-w-0 flex-1 rounded-3xl bg-muted/20 px-6 py-6 sm:px-8 sm:py-8 lg:px-12 dark:inset-shadow-accent">
          {children}
        </div>
      </div>
    </SidebarProvider>
  );
}

export default DocsShell;
