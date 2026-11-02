"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { MetallicButtonOutline } from "@/components/features/brand/metallic-button-outline";
import { MetallicLogo } from "@/components/features/brand/metallic-logo";
import { PrimaryButton } from "@/components/features/brand/primary-btn";
import { SecondaryButton } from "@/components/features/brand/secondary-btn";
import { cn } from "@/lib/utils";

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
          className="from-foreground via-foreground/90 to-foreground/70 max-w-md bg-linear-to-b bg-clip-text text-4xl font-light tracking-tight text-transparent text-shadow-2xs sm:max-w-xl sm:text-5xl sm:leading-tight">
          Things I designed when standard UI felt flat
        </motion.h1>

        {/* Hero Description */}
        <motion.p
          variants={itemVariants}
          className="text-muted-foreground mt-3.5 max-w-lg text-center text-sm leading-relaxed sm:mt-4 sm:text-base">
          A curated shelf of tactile, responsive component blocks.
          <br className="max-[400px]:hidden" />
          Production-ready primitives ready to copy or install.
        </motion.p>

        {/* Hero Actions & Interactive Hand-drawn Arrow */}
        <motion.div
          variants={itemVariants}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
          <PrimaryButton size="default" asChild>
            <Link href="/docs/quick-start" className="text-shadow-xs">
              Explore All Blocks
            </Link>
          </PrimaryButton>
          <div className="relative">
            <div
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute -bottom-7 left-1/2 z-20 flex w-max -translate-x-3 items-start gap-1 select-none">
              {/* Organic hand-drawn curved arrow pointing up-left towards button */}
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-muted-foreground/80 size-4 -scale-x-100 -rotate-12 transition-transform sm:size-4.5">
                <path d="M14 44 C 24 38, 38 28, 46 16" />
                <path d="M38 14 L 47 16 L 48 25" />
              </svg>
              <span className="font-handwriting text-muted-foreground -rotate-2 text-sm tracking-wide select-none sm:text-base">
                how it works
              </span>
            </div>
            <MetallicButtonOutline>
              <SecondaryButton size="sm" asChild>
                <Link href="/docs">Documentation</Link>
              </SecondaryButton>
            </MetallicButtonOutline>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
