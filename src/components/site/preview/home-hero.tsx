"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { React, ShadcnUI, TailwindCSS, NextJs } from "developer-icons";
import { PrimaryButton } from "@/components/core/primary-btn";
import { SecondaryButton } from "@/components/core";
import { cn } from "@/lib/utils";

const ICONS = [ShadcnUI, NextJs, React, TailwindCSS];
const OFFSETS = [1, -4, -4, 2];

export interface HeroSectionProps {
  readonly className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.02,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.15 : 0.45,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  return (
    <section aria-labelledby="hero-heading" className={cn("site-hero-section", className)}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4">
        {/* Technology Stack Badges */}
        <motion.div variants={itemVariants} className="flex items-center gap-1.5 pt-2 pb-1">
          {ICONS.map((Icon, i) => {
            const yOffset = OFFSETS[i] ?? 0;
            return (
              <span
                key={i}
                style={{ transform: `translateY(${yOffset}px)` }}
                className="inset-shadow-foreground/4 inset-shadow-sm flex size-7 items-center gap-1 rounded-lg bg-muted p-1.5 transition-transform sm:size-8 dark:inset-shadow-foreground/30 dark:shadow-foreground/10">
                <Icon className={i === 0 ? "dark:invert" : ""} />
              </span>
            );
          })}
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          id="hero-heading"
          variants={itemVariants}
          className="max-w-xl bg-linear-to-b from-foreground via-foreground/90 to-foreground/70 bg-clip-text font-medium text-2xl text-transparent tracking-tight sm:text-3xl md:text-4xl">
          Things I designed when standard UI felt flat
        </motion.h1>

        {/* Hero Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-xl text-muted-foreground text-sm leading-relaxed sm:text-base">
          A curated shelf of tactile, responsive component blocks built with React 19, Next.js, and
          shadcn/ui. Copy clean code or install directly with the CLI.
        </motion.p>

        {/* Hero Actions & Interactive Hand-drawn Arrow */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
          <PrimaryButton size="sm" asChild>
            <Link href="/docs/quick-start">Explore All Blocks</Link>
          </PrimaryButton>
          <div className="relative">
            <div className="pointer-events-none absolute -bottom-8 left-1/2 z-20 flex w-max -translate-x-2 select-none items-start gap-1 text-muted-foreground">
              {/* Organic hand-drawn curved arrow pointing up-left towards button */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 -rotate-12 -scale-x-100 text-muted-foreground/80 transition-transform">
                <path d="M14 44 C 24 38, 38 28, 46 16" />
                <path d="M38 14 L 47 16 L 48 25" />
              </svg>
              <span className="-rotate-2 select-none font-handwriting text-lg text-muted-foreground tracking-wide">
                how it works
              </span>
            </div>
            <SecondaryButton size="sm" asChild>
              <Link href="/docs">Documentation</Link>
            </SecondaryButton>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
