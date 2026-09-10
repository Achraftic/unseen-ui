/**
 * @title "Glow Feature Grid"
 * @description "Grid of feature cards with tactile inset shadow icon badges and ambient corner glow on hover."
 */
"use client";

import type * as React from "react";
import { Zap, ShieldCheck, Layers, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
  glowClass: string;
  linkText: string;
}

const FEATURES: Feature[] = [
  {
    title: "Production Ready",
    description:
      "Engineered with strict TypeScript, standard Tailwind CSS tokens, and fully accessible Radix primitives.",
    icon: Zap,
    glowClass: "-top-10 -left-10",
    linkText: "Learn more",
  },
  {
    title: "Strict OKLCH Design",
    description:
      "Curated warm editorial OKLCH palette avoiding pure black or harsh borders for modern luxury aesthetics.",
    icon: ShieldCheck,
    glowClass: "-top-10 -right-10",
    linkText: "View palette",
  },
  {
    title: "One-Command CLI",
    description:
      "Directly install blocks into your Next.js and React projects using the standard shadcn CLI.",
    icon: Layers,
    glowClass: "-bottom-10 -right-10",
    linkText: "See registry",
  },
];

export default function FeatureGrid01() {
  return (
    <div className="w-full max-w-5xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="group/card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-sm">
              {/* Corner Ambient Glow on hover */}
              <div
                className={cn(
                  "pointer-events-none absolute h-36 w-36 rounded-full bg-primary/15 opacity-0 blur-[45px] transition-opacity duration-500 group-hover/card:opacity-100",
                  feature.glowClass,
                )}
              />

              <div className="relative z-10 flex h-full flex-col">
                {/* Tactile Inset Shadow Icon Badge */}
                <div className="inset-shadow-sm inset-shadow-white/20 mb-4 flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary text-primary-foreground shadow-xs">
                  <Icon className="size-5" />
                </div>

                <h3 className="mb-2 font-medium text-foreground text-lg tracking-tight">
                  {feature.title}
                </h3>

                <p className="flex-1 text-muted-foreground text-xs leading-relaxed sm:text-sm">
                  {feature.description}
                </p>

                <div className="mt-6 flex cursor-pointer items-center gap-1 font-medium text-foreground text-xs transition-colors group-hover/card:text-primary">
                  <span>{feature.linkText}</span>
                  <ChevronRight className="size-3.5 transition-transform group-hover/card:translate-x-1" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
