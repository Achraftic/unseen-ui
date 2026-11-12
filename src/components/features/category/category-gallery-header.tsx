"use client";

import { ArrowRight, Layers } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export interface CategoryGalleryHeaderProps {
  readonly categoriesCount: number;
  readonly blocksCount: number;
  readonly className?: string;
}

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.23, 1, 0.32, 1],
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: [0.23, 1, 0.32, 1],
    },
  },
};

/**
 * Animated header summary displaying component group and block metrics.
 * Uses Framer Motion with reduced-motion support and zero hover animations.
 */
export function CategoryGalleryHeader({
  categoriesCount,
  blocksCount,
  className,
}: CategoryGalleryHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={cn("flex items-center justify-between", className)}>
        <h2 className="text-muted-foreground flex items-center gap-2 text-xs font-medium">
          <Layers className="size-4" aria-hidden="true" />
          <span>{categoriesCount} Component Groups</span>
          <span aria-hidden="true">•</span>
          <span>{blocksCount} Total Components</span>
        </h2>
      </div>
    );
  }

  return (
    <motion.div
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      className={cn("flex items-center justify-end", className)}>
      <Link
        href={"/docs"}
        className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs font-medium">
        <motion.span variants={itemVariants}>{blocksCount} Total Components</motion.span>
        <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
}

export default CategoryGalleryHeader;
