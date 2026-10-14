"use client";

import { useState } from "react";
import { PanelLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarProvider } from "@/components/ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { DocsSidebar } from "./docs-sidebar";
import type { CategorySummary } from "@/lib/registry";

export interface MobileDocsNavProps {
  readonly categories: CategorySummary[];
}

export function MobileDocsNav({ categories }: MobileDocsNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between rounded-xl border border-border/80 bg-card/60 p-2.5 backdrop-blur-xs">
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground">
          Navigation
        </span>
        <span className="text-xs text-muted-foreground truncate">
          Documentation & Blocks
        </span>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 rounded-lg px-2.5 text-xs shadow-none">
            <PanelLeft className="size-3.5" />
            <span>Browse</span>
            <ChevronRight className="size-3 opacity-60" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] p-0 sm:w-80">
          <SheetHeader className="border-b border-border/70 p-4 text-left">
            <SheetTitle className="text-sm font-medium">Docs & Blocks</SheetTitle>
            <SheetDescription className="text-xs">
              Explore guides, registry categories, and components
            </SheetDescription>
          </SheetHeader>
          <div className="h-[calc(100vh-5rem)] overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-2">
            <SidebarProvider className="min-h-0 w-full">
              <DocsSidebar
                categories={categories}
                onNavigate={() => setOpen(false)}
              />
            </SidebarProvider>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default MobileDocsNav;
