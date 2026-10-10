"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { CategoryCard } from "./category-card";
import type { CategorySummary } from "@/lib/registry";
import { cn } from "@/lib/utils";

export interface CategoryListProps {
  readonly categories: readonly CategorySummary[];
  readonly blockTitleMap?: ReadonlyMap<string, string>;
  readonly className?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: [0.23, 1, 0.32, 1],
    },
  },
};

export function CategoryList({ categories, blockTitleMap, className }: CategoryListProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3",
          className,
        )}>
        {categories.map((cat) => (
          <CategoryCard key={cat.name} category={cat} blockTitleMap={blockTitleMap} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3",
        className,
      )}>
      {categories.map((cat) => (
        <motion.div key={cat.name} variants={cardItemVariants} className="h-full">
          <CategoryCard category={cat} blockTitleMap={blockTitleMap} />
        </motion.div>
      ))}
    </motion.div>
  );
}

export default CategoryList;
