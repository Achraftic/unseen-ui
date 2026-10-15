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
    <SidebarProvider defaultOpen={true} className="min-h-[calc(100vh-3.5rem)] w-full">
      <div className="flex min-h-[calc(100vh-3.5rem)] w-full">
        {/* Desktop Sticky Sidebar (Full Screen Remaining Height with Inner Scroll Auto & Hidden Scrollbar) */}
        <aside className="no-scrollbar sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-sidebar-border/60 border-r bg-sidebar/30 backdrop-blur-xs [scrollbar-width:none] lg:block xl:w-72 [&::-webkit-scrollbar]:hidden">
          <DocsSidebar categories={categories} />
        </aside>

        {/* Fluid Main Content Container (No Max Width Restriction) */}
        <div className="w-full min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-12">{children}</div>
      </div>
    </SidebarProvider>
  );
}

export default DocsShell;
