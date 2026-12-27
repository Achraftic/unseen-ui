/**
 * @title "Create  Button"
 * @description "Expandable project action button with an optional custom icon and responsive size variants."
 */
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ButtonCreateVariants = cva(
  "inset-shadow-muted-foreground/35 border-border/40 from-muted/50 to-background text-foreground hover:from-muted/70 hover:to-background focus-visible:ring-ring flex inline-flex shrink-0 cursor-pointer items-center overflow-hidden border bg-gradient-to-l font-medium shadow-md inset-shadow-sm backdrop-blur transition-all duration-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      size: {
        default:
          "h-9 gap-2 rounded-md px-4 py-2 text-sm has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-4",
        xs: "h-6 gap-1 rounded-sm px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-sm px-3 has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 rounded-lg px-6 has-[>svg]:px-4 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface ButtonCreateButtonProps
  extends React.ComponentProps<typeof motion.button>,
    VariantProps<typeof ButtonCreateVariants> {
  children?: React.ReactNode;
  icon?: React.ReactNode;
}

export function ButtonCreateButton({
  className,
  size,
  children = "Create a Project",
  icon,
  disabled,
  onClick,
  ...props
}: ButtonCreateButtonProps) {
  const [show, setShow] = React.useState(false);
  return (
    <motion.button
      {...props}
      type="button"
      disabled={disabled}
      animate={{ width: "auto" }}
      exit={{ width: 0 }}
      transition={{
        ease: "easeInOut",
      }}
      className={cn(ButtonCreateVariants({ size, className }))}
      onClick={(event) => {
        onClick?.(event);
        setShow((prev) => !prev);
      }}>
      {icon ?? <Plus />}
      <AnimatePresence initial={false}>
        {show && (
          <motion.span
            key="label"
            initial={{ opacity: 0, width: 0, x: -4 }}
            animate={{ opacity: 1, width: "auto", x: 0 }}
            exit={{ opacity: 0, width: 0, x: -4 }}
            transition={{ duration: 0.18 }}
            className="whitespace-nowrap">
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default ButtonCreateButton;
