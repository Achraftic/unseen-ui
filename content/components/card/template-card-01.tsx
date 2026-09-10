/**
 * @title "Template Action Card"
 * @description "Interactive template showcase card with quick preview eye trigger and metadata badges."
 */
"use client";

import * as React from "react";
import { Eye, FileText, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TemplateItem {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  description: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "executive-suite",
    name: "Executive Minimal",
    category: "Corporate",
    updatedAt: "Sep 10, 2026",
    description: "High-density clean typographic layout tailored for senior leadership.",
  },
  {
    id: "tech-compact",
    name: "Tech Compact",
    category: "Engineering",
    updatedAt: "Sep 08, 2026",
    description: "Single-page condensed template optimized for software engineers.",
  },
];

export default function TemplateCard01() {
  const [_selectedId, setSelectedId] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-3xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border/70 bg-card transition-all duration-200 hover:border-[oklch(0.55_0.22_256)]/40 hover:shadow-[oklch(0.55_0.22_256)]/10 hover:shadow-xs">
            {/* Preview Sheet Area */}
            <div className="relative aspect-4/3 w-full overflow-hidden bg-muted/40 p-6 transition-colors group-hover:bg-muted/60">
              {/* Document Skeleton Preview */}
              <div className="flex h-full w-full flex-col gap-2 rounded-lg border border-border/80 bg-background p-4 shadow-xs">
                <div className="flex items-center justify-between border-border/60 border-b pb-2">
                  <div className="h-2.5 w-24 rounded-xs bg-foreground/80" />
                  <div className="h-2 w-12 rounded-xs bg-muted-foreground/50" />
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="h-1.5 w-full rounded-xs bg-muted-foreground/40" />
                  <div className="h-1.5 w-5/6 rounded-xs bg-muted-foreground/30" />
                  <div className="h-1.5 w-4/6 rounded-xs bg-muted-foreground/30" />
                </div>
                <div className="mt-auto flex items-center gap-1.5 pt-2">
                  <div className="h-3.5 w-12 rounded-xs bg-muted" />
                  <div className="h-3.5 w-14 rounded-xs bg-muted" />
                </div>
              </div>
            </div>

            {/* Bottom Actions & Meta */}
            <div className="flex flex-col space-y-3 p-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground text-sm tracking-tight transition-colors group-hover:text-[oklch(0.55_0.22_256)]">
                    {tpl.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Calendar className="size-3" />
                    <span>{tpl.updatedAt}</span>
                  </div>
                </div>
                <p className="line-clamp-1 text-muted-foreground text-xs leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-border border-t pt-1">
                <div className="flex items-center gap-1 text-muted-foreground text-xs">
                  <FileText className="size-3.5 text-muted-foreground/70" />
                  <span>{tpl.category}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="size-7 p-0 text-muted-foreground hover:text-foreground"
                    onClick={() => setSelectedId(tpl.id)}
                    title="Quick Preview">
                    <Eye className="size-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    className="inset-shadow-[#e9e8e5] inset-shadow-xs h-7 gap-1 rounded-lg border border-[oklch(0.55_0.22_256)] bg-[oklch(0.55_0.22_256)] bg-linear-to-b from-[oklch(0.55_0.22_256)] to-[oklch(0.55_0.22_256)]/80 px-2.5 font-medium text-[11px] text-white shadow-2xs hover:bg-[oklch(0.55_0.22_256)]/85 active:translate-y-px"
                    onClick={() => setSelectedId(tpl.id)}>
                    <span>Use Template</span>
                    <ArrowRight className="size-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
