/**
 * @title "Template Preview Card"
 * @description "Interactive template showcase cards with rich image previews, metadata details, and direct action triggers."
 */
"use client";

import * as React from "react";
import Image from "next/image";
import { Eye, FileText, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TemplateItem {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  description: string;
  image: string;
}

const TEMPLATE: TemplateItem = {
  id: "executive-suite",
  name: "Executive Minimal",
  category: "Corporate",
  updatedAt: "Sep 10, 2026",
  description: "High-density clean typographic layout tailored for senior leadership.",
  image:
    "https://images.unsplash.com/photo-1698327615546-7f30183aa4e3?w=800&h=500&fit=crop&auto=format&q=80",
};

export default function TemplatePreviewCard() {
  const [_isSelected, setIsSelected] = React.useState(false);

  return (
    <div className="flex w-full items-center justify-center p-4 sm:p-6">
      <div className="relative flex w-full max-w-sm flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card">
        {/* Image Thumbnail Preview */}
        <div className="p-3 pb-0">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-border/40 bg-muted/40">
            <Image
              src={TEMPLATE.image}
              alt={TEMPLATE.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom Actions & Meta */}
        <div className="flex flex-col space-y-3.5 p-4 pt-3.5 sm:p-5 sm:pt-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-foreground text-sm tracking-tight">
                {TEMPLATE.name}
              </h3>
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Calendar className="size-3" />
                <span>{TEMPLATE.updatedAt}</span>
              </div>
            </div>
            <p className="line-clamp-2 text-muted-foreground text-xs leading-relaxed">
              {TEMPLATE.description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <FileText className="size-3.5 text-muted-foreground/70" />
              <span>{TEMPLATE.category}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="sm"
                className="size-7 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => setIsSelected(true)}
                title="Quick Preview">
                <Eye className="size-3.5" />
              </Button>
              <Button
                size="sm"
                className="inset-shadow-[#e9e8e5] inset-shadow-xs h-7 gap-1 rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] px-2.5 font-medium text-[11px] text-white shadow-2xs hover:bg-[#004BD9] active:translate-y-px"
                onClick={() => setIsSelected(true)}>
                <span>Use Template</span>
                <ArrowRight className="size-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
