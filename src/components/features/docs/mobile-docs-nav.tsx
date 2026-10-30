"use client";

import { useState } from "react";
import { PanelLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CategorySummary } from "@/lib/registry";
import { MobileNav } from "../navigation";

export interface MobileDocsNavProps {
  readonly categories: CategorySummary[];
}

export function MobileDocsNav({ categories }: MobileDocsNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-border/80 bg-card/60 flex items-center justify-between rounded-xl border p-2.5 backdrop-blur-xs">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        className="h-8 gap-1.5 rounded-lg px-2.5 text-xs shadow-none">
        <PanelLeft className="size-3.5" />
        <span>Browse</span>
        <ChevronRight className="size-3 opacity-60" />
      </Button>
      {open && <MobileNav categories={categories} />}
    </div>
  );
}

export default MobileDocsNav;
