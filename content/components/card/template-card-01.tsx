/**
 * @title "Article Preview Card"
 * @description "Clean editorial showcase card with image preview, publish date metadata, and direct case study action trigger."
 */
"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticleItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

const ARTICLE: ArticleItem = {
  id: "tactile-design-systems",
  title: "Building Tactile Interfaces",
  date: "Oct 14, 2026",
  description:
    "How directional lighting, physical weight, and micro-elevations transform flat web screens into tangible tools.",
  image:
    "https://images.unsplash.com/photo-1698327615546-7f30183aa4e3?w=800&h=500&fit=crop&auto=format&q=80",
};

export default function TemplatePreviewCard() {
  const [_isSelected, setIsSelected] = React.useState(false);

  return (
    <div className="flex w-full items-center justify-center p-2 sm:p-6">
      <div className="relative flex w-full max-w-sm flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
        {/* Image Thumbnail Preview */}
        <div className="p-3 pb-0">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-border/40 bg-muted/40">
            <Image
              src={ARTICLE.image}
              alt={ARTICLE.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom Actions & Meta */}
        <div className="flex flex-col space-y-5 p-4 pt-3.5 sm:p-5 sm:pt-4">
          <div className="space-y-3">
            <h3 className="font-medium text-foreground text-xl tracking-tight">{ARTICLE.title}</h3>
            <p className="line-clamp-2 text-muted-foreground text-sm leading-relaxed">
              {ARTICLE.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Calendar className="size-3 text-muted-foreground/70" />
              <span>{ARTICLE.date}</span>
            </div>

            <Button
              size="sm"
              className="inset-shadow-[#e9e8e5] inset-shadow-xs h-7 gap-1 rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] px-2.5 font-medium text-[11px] text-white shadow-2xs hover:bg-[#004BD9] active:translate-y-px"
              onClick={() => setIsSelected(true)}>
              <span>Read Case Study</span>
              <ArrowRight className="size-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
