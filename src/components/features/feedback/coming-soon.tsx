"use client";

import type * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { PrimaryBtn, SecondaryBtn } from "@/components/features/brand";
import { DotGrid } from "@/components/features/backgrounds";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface ComingSoonProps {
  /** Title of the upcoming section or page */
  readonly title?: string;

  /** Subtitle / description explaining what's being built */
  readonly description?: string;

  /** Badge text */
  readonly badge?: string;

  /** Primary action URL */
  readonly backHref?: string;

  /** Primary action button label */
  readonly backLabel?: string;

  /** Whether to show the GitHub link */
  readonly showSecondaryAction?: boolean;

  /** Optional custom secondary action */
  readonly secondaryAction?: React.ReactNode;

  /** Whether to show the dot background pattern */
  readonly showDotPattern?: boolean;

  /** Optional custom content below the description */
  readonly children?: React.ReactNode;

  /** Additional class name for the container */
  readonly className?: string;
}

export function ComingSoon({
  title = "Coming Soon",
  description = "This section is currently under active development. Production-ready components and resources will be released here soon.",
  badge = "In Development",
  backHref = "/",
  backLabel = "Browse Components",
  showSecondaryAction = true,
  secondaryAction,
  showDotPattern = true,
  children,
  className,
}: ComingSoonProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  return (
    <div
      className={cn(
        "relative mx-auto flex min-h-[50vh] w-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:py-24",
        className,
      )}
    >
      {showDotPattern && (
        <DotGrid
          gap={26}
          dotSize={2}
          proximity={130}
          className="absolute inset-0 h-full w-full"
        />
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full flex-col items-center"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants}>
          <Badge variant="info">{badge}</Badge>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="from-foreground via-foreground/90 to-foreground/70 mx-auto mt-5 max-w-sm bg-linear-to-b bg-clip-text text-center text-3xl leading-tight font-light tracking-tight text-transparent sm:max-w-3xl sm:text-4xl md:text-5xl"
        >
          {title}
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-muted-foreground mx-auto mt-4 max-w-lg text-base leading-relaxed"
        >
          {description}
        </motion.p>

        {/* Custom content */}
        {children && (
          <motion.div
            variants={itemVariants}
            className="mt-6 w-full"
          >
            {children}
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <PrimaryBtn asChild>
            <Link href={backHref}>
              <span>{backLabel}</span>
              <ArrowRight className="size-4" />
            </Link>
          </PrimaryBtn>

         
        </motion.div>
      </motion.div>
    </div>
  );
}

export default ComingSoon;