"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Bea, Juno, Moss, Nova, Pip, Rex, Zuri } from "@/components/dotmates";
import { cn } from "@/lib/utils";

export const FLOATING_DOTMATES = [
  {
    Component: Moss,
    className: "-rotate-12 -translate-y-4 sm:-translate-y-7 md:-translate-y-10",
  },
  {
    Component: Bea,
    className: "rotate-12 -translate-y-3 sm:-translate-y-5 md:-translate-y-7",
  },
  {
    Component: Juno,
    className: "-rotate-6 -translate-y-1.5 sm:-translate-y-2 md:-translate-y-3",
  },
  {
    Component: Rex,
    className: "rotate-8 translate-y-1.5 sm:translate-y-2 md:translate-y-3",
  },
  {
    Component: Zuri,
    className: "rotate-6 -translate-y-1.5 sm:-translate-y-2 md:-translate-y-3",
  },
  {
    Component: Nova,
    className: "-rotate-12 -translate-y-3 sm:-translate-y-5 md:-translate-y-7",
  },
  {
    Component: Pip,
    className: "rotate-3 -translate-y-4 sm:-translate-y-7 md:-translate-y-10",
  },
] as const;

export function DotmatesHeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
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

  const avatarsContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
        delayChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const avatarItemVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.75,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 320,
        damping: 22,
        mass: 0.8,
      },
    },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-4xl text-center">
      <motion.h1
        variants={itemVariants}
       className="lea from-foreground via-foreground/90 to-foreground/70 max-w-md bg-linear-to-b bg-clip-text  text-4xl text-center font-light tracking-tight text-transparent sm:max-w-xl sm:text-6xl sm:leading-tight mx-auto">
        Meet the DotMates
      </motion.h1>
      

      <motion.p
        variants={itemVariants}
        className="text-muted-foreground mx-auto mt-4 max-w-xl text-sm leading-relaxed md:text-base">
        10 charming, customizable SVG characters built for React 19 and Next.js. Parametric
        geometry, playful facial expressions, and zero external dependencies.
      </motion.p>

      {/* Aligned Row of DotMates */}
      <motion.div
        variants={avatarsContainerVariants}
        className="mt-8 flex items-center justify-center gap-1.5 sm:gap-3 md:gap-5">
        {FLOATING_DOTMATES.map(({ Component, className }, index) => (
          <motion.div
            key={index}
            aria-hidden="true"
            variants={avatarItemVariants}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    scale: 1.18,
                    transition: { type: "spring", stiffness: 400, damping: 16 },
                  }
            }
            className={cn("size-11 select-none sm:size-14 md:size-16", className)}>
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -5, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 3 + (index % 3) * 0.5,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }
              }
              className="size-full">
              <Component className="size-full" animated={!shouldReduceMotion} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
