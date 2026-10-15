/**
 * @title "Dual Infinite Tech Marquee"
 * @description "Continuous dual-row scrolling technology showcase with edge gradient fade masks, hover pause, and developer icons."
 */
"use client";

import type * as React from "react";
import {
  Docker,
  Figma,
  GraphQL,
  NextJs,
  NodeJs,
  PostgreSQL,
  Prisma,
  Python,
  React as ReactIcon,
  Redis,
  ShadcnUI,
  Supabase,
  TailwindCSS,
  TypeScript,
} from "developer-icons";
import { cn } from "@/lib/utils";

interface TechItem {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROW_ONE: TechItem[] = [
  { name: "React 19", icon: ReactIcon },
  { name: "Next.js", icon: NextJs },
  { name: "TypeScript", icon: TypeScript },
  { name: "Tailwind CSS", icon: TailwindCSS },
  { name: "shadcn/ui", icon: ShadcnUI },
  { name: "GraphQL", icon: GraphQL },
  { name: "Figma", icon: Figma },
];

const ROW_TWO: TechItem[] = [
  { name: "PostgreSQL", icon: PostgreSQL },
  { name: "Node.js", icon: NodeJs },
  { name: "Docker", icon: Docker },
  { name: "Redis", icon: Redis },
  { name: "Python", icon: Python },
  { name: "Prisma", icon: Prisma },
  { name: "Supabase", icon: Supabase },
];

function MarqueeRow({ items, reverse = false }: { items: TechItem[]; reverse?: boolean }) {
  // Duplicate array for seamless infinite marquee loop
  const duplicated = [...items, ...items];

  return (
    <div className="group relative flex overflow-hidden py-3">
      <div
        className={cn(
          "flex shrink-0 items-center gap-6 sm:gap-12 group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-scroll-reverse" : "animate-marquee-scroll",
        )}>
        {duplicated.map((tech, idx) => {
          const Icon = tech.icon;
          return (
            <div
              key={`${tech.name}-${idx}`}
              className="group/item relative flex flex-col items-center justify-center gap-2">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-border/80 bg-card p-3 text-card-foreground shadow-xs transition-all duration-300 hover:scale-110 hover:border-foreground/30 hover:shadow-sm">
                <Icon className="size-8 transition-transform duration-300" />
              </div>
              <span className="pointer-events-none absolute -bottom-6 z-20 whitespace-nowrap rounded-md bg-foreground px-2.5 py-0.5 font-medium text-background text-xs opacity-0 shadow-md transition-all duration-200 group-hover/item:opacity-100">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TechMarquee01() {
  return (
    <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-background p-3 sm:p-8 md:p-10">
      {/* Header */}
      <div className="mb-8 text-center">
        <h3 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
          Engineered with Modern Stacks
        </h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground text-xs leading-relaxed sm:text-sm">
          Seamlessly integrated with battle-tested frameworks, tools, and developer primitives.
        </p>
      </div>

      {/* Marquee Container with Gradient Side Masks */}
      <div className="relative space-y-6 overflow-hidden py-4">
        {/* Left Gradient Edge Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent sm:w-24 md:w-32" />

        {/* Right Gradient Edge Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent sm:w-24 md:w-32" />

        {/* First Row: Leftward Continuous Flow */}
        <MarqueeRow items={ROW_ONE} reverse={false} />

        {/* Second Row: Rightward Continuous Flow */}
        <MarqueeRow items={ROW_TWO} reverse={true} />
      </div>

      {/* Embedded Continuous Scroll Keyframes */}
      <style jsx global>{`
        @keyframes marqueeScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeScrollReverse {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-marquee-scroll {
          animation: marqueeScroll 25s linear infinite;
        }
        .animate-marquee-scroll-reverse {
          animation: marqueeScrollReverse 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
