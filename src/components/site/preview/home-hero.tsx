"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { React, ShadcnUI, TailwindCSS, NextJs } from "developer-icons";
import { PrimaryButton } from "@/components/core/primary-btn";
import { MetallicLogo, SecondaryButton } from "@/components/core";
import { cn } from "@/lib/utils";

const TECH_STACK = [
  { name: "React 19", Icon: React },
  { name: "Next.js 16", Icon: NextJs },
  { name: "Tailwind CSS", Icon: TailwindCSS },
  { name: "shadcn/ui", Icon: ShadcnUI, invertDark: true },
];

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
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "site-hero-section relative mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center",
        className,
      )}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex w-full flex-col items-center text-center">
        {/* Metallic Paint Logo Mark (Top of Heading) */}
        <motion.div
          variants={itemVariants}
          className="relative mb-4 flex items-center justify-center sm:mb-5">
          <MetallicLogo
            className="size-28 sm:size-32 md:size-36"
            scale={0.78}
            edgeBend={0.8}
            dispersion={0.35}
            distortion={0.06}
            speed={0.85}
          />
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          id="hero-heading"
          variants={itemVariants}
          className="max-w-md bg-linear-to-b from-foreground via-foreground/90 to-foreground/70 bg-clip-text font-light text-2xl text-4xl text-transparent tracking-tight sm:max-w-xl sm:text-5xl sm:leading-tight">
          Things I designed when standard UI felt flat
        </motion.h1>

        {/* Hero Description with Responsive Centered Tech Stack */}
        <motion.p
          variants={itemVariants}
          className="mt-3.5 max-w-2xl text-center text-muted-foreground text-sm leading-relaxed sm:mt-4 sm:text-base">
          <span className="block">A curated shelf of tactile, responsive component blocks</span>
          <span className="mt-1.5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:mt-2 sm:gap-x-2.5 sm:gap-y-2.5">
            <span className="whitespace-nowrap">built for developers</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span>with</span>
              <span
                role="img"
                aria-label="React 19, Next.js 16, Tailwind CSS, and shadcn/ui"
                className="group/capsule inset-shadow-muted-foreground/16 inset-shadow-sm inline-flex items-center gap-1 rounded-full bg-card text-card-foreground px-1.5 py-0.5 shadow-foreground/10 shadow-sm">
                {TECH_STACK.map(({ name, Icon, invertDark }) => (
                  <span
                    key={name}
                    className="group/chip relative inline-flex size-5.5 cursor-default items-center justify-center rounded-md p-0.5 shadow-sm sm:size-6 dark:shadow-foreground/8">
                    <Icon className={cn("size-3.5 sm:size-4", invertDark && "dark:invert")} />
                    {/* Floating Micro-Badge Tooltip */}
                    <span className="pointer-events-none absolute -top-7 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-md border border-border/80 bg-popover px-1.5 py-0.5 font-medium font-sans text-[10px] text-popover-foreground opacity-0 shadow-xs transition-opacity duration-150 group-hover/chip:opacity-100">
                      {name}
                    </span>
                  </span>
                ))}
              </span>
            </span>
            <span className="whitespace-nowrap">ready to copy or install.</span>
          </span>
        </motion.p>

        {/* Hero Actions & Interactive Hand-drawn Arrow */}
        <motion.div
          variants={itemVariants}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
          <PrimaryButton size="sm" asChild>
            <Link href="/docs/quick-start">Explore All Blocks</Link>
          </PrimaryButton>
          <div className="relative">
            <div className="pointer-events-none absolute -bottom-7 left-1/2 z-20 flex w-max -translate-x-3 select-none items-start gap-1 text-muted-foreground">
              {/* Organic hand-drawn curved arrow pointing up-left towards button */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 -rotate-12 -scale-x-100 text-muted-foreground/80 transition-transform sm:size-4.5">
                <path d="M14 44 C 24 38, 38 28, 46 16" />
                <path d="M38 14 L 47 16 L 48 25" />
              </svg>
              <span className="-rotate-2 select-none font-handwriting text-muted-foreground text-sm tracking-wide sm:text-base">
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
