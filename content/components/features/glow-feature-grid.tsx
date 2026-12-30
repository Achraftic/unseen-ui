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
    title: "Proven Architecture",
    description:
      "Curated layouts and typography tested to pass applicant tracking systems and recruiter scans with ease.",
    icon: ShieldCheck,
    glowClass: "-top-10 -right-10",
    linkText: "View guidelines",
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

export default function GlowFeatureGrid() {
  return (
    <div className="w-full max-w-5xl p-2 sm:p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="group/card border-border/70 bg-card text-card-foreground relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 shadow-xs transition-all duration-300 hover:border-[#0055FF]/40 hover:shadow-sm hover:shadow-[#0055FF]/10 sm:p-6">
              {/* Corner Ambient Glow on hover */}
              <div
                className={cn(
                  "pointer-events-none absolute h-36 w-36 rounded-full bg-[#0055FF]/25 opacity-20 blur-[50px] transition-opacity duration-500 group-hover/card:opacity-85",
                  feature.glowClass,
                )}
              />

              <div className="relative z-10 flex h-full flex-col">
                {/* Tactile Inset Shadow Icon Badge from Resume Builder */}
                <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] text-white shadow-xs inset-shadow-xs inset-shadow-[#e9e8e5]">
                  <Icon className="size-5" />
                </div>

                <h3 className="text-foreground mb-2 text-lg font-medium tracking-tight">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground flex-1 text-xs leading-relaxed sm:text-sm">
                  {feature.description}
                </p>

                <div className="text-foreground mt-6 flex cursor-pointer items-center gap-1 text-xs font-medium transition-colors group-hover/card:text-[#0055FF]">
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
