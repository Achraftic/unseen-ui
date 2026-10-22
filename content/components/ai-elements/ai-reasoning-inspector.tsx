/**
 * @title "AI Reasoning Inspector"
 * @description "Collapsible chain-of-thought drawer displaying internal reasoning tokens, execution duration, and animated step-by-step logic."
 */
"use client";

import * as React from "react";
import { ChevronDown, Clock, ListOrdered, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const REASONING_STEPS = [
  "Parsed user query to detect intent and requested format constraints.",
  "Queried localized documentation index for related API signatures.",
  "Synthesized solution verifying tokens, dependencies, and strict accessibility standards.",
];

export default function AiReasoningInspector() {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="flex flex-col gap-4">
        {/* Header Trigger */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">Thought Process</span>
                <span className="text-[10px] text-muted-foreground">
                  2.4s
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Generated 842 reasoning tokens</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <span>{isOpen ? "Hide logic" : "Show logic"}</span>
            <ChevronDown className={cn("size-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
          </Button>
        </div>

        {/* Collapsible Animated Reasoning Body */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -4 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -4 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-3 rounded-2xl bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground">
                <div className="flex items-center gap-2 text-foreground font-medium">
                  <ListOrdered className="size-3.5 text-foreground" />
                  <span>Step-by-step breakdown</span>
                </div>
                <div className="space-y-2 pl-1">
                  {REASONING_STEPS.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * (idx + 1), duration: 0.2 }}
                      className="flex items-start gap-2 text-xs"
                    >
                      <CheckCircle2 className="size-3.5 mt-0.5 text-foreground shrink-0" />
                      <span>{step}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-[11px] text-muted-foreground/80">
                  <Clock className="size-3" />
                  <span>Completed in 2,418ms with 0 hallucination alerts</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Final Response Preview */}
        <div className="pt-2 text-sm text-foreground">
          <p>
            Here is the requested solution. The reasoning above validated that all dependencies are strictly contained and follow semantic tokens.
          </p>
        </div>
      </div>
    </div>
  );
}
