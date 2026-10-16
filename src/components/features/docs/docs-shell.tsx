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
        <aside className="no-scrollbar sticky top-12 hidden h-[calc(100vh-3rem)]  shrink-0 flex flex-col overflow-hidden  backdrop-blur-xs lg:block w-60 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <DocsSidebar categories={categories} />
        </aside>

        {/* Fluid Main Content Container (No Max Width Restriction) */}
        <div className="w-full min-w-0 flex-1 px-6 py-6 sm:px-8 sm:py-8 lg:px-12 bg-muted/20 inset-shadow-sm inset-shadow-white dark:inset-shadow-accent rounded-3xl">{children}</div>
      </div>
    </SidebarProvider>
  );
}

export default DocsShell;
