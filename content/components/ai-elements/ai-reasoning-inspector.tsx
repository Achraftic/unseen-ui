/**
 * @title "AI Reasoning Inspector"
 * @description "Collapsible chain-of-thought drawer displaying internal reasoning tokens, execution duration, and animated step-by-step logic."
 */
"use client";

import * as React from "react";
import { ChevronDown, Clock, ListOrdered, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-medium text-foreground text-xs">Thought Process</span>
                <span className="text-[9px] text-muted-foreground">2.4s</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Generated 842 reasoning tokens</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="h-7 gap-1 px-2 text-[11px] text-muted-foreground hover:text-foreground">
            <span>{isOpen ? "Hide logic" : "Show logic"}</span>
            <ChevronDown
              className={cn("size-3 transition-transform duration-200", isOpen && "rotate-180")}
            />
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
              className="overflow-hidden">
              <div className="space-y-2 rounded-xl bg-muted/40 p-3 text-[11px] text-muted-foreground leading-relaxed">
                <div className="flex items-center gap-1.5 font-medium text-[11px] text-foreground">
                  <ListOrdered className="size-3 text-foreground" />
                  <span>Step-by-step breakdown</span>
                </div>
                <div className="space-y-1.5 pl-0.5">
                  {REASONING_STEPS.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * (idx + 1), duration: 0.2 }}
                      className="flex items-start gap-1.5 text-[11px]">
                      <CheckCircle2 className="mt-0.5 size-3 shrink-0 text-foreground" />
                      <span>{step}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 pt-0.5 text-[10px] text-muted-foreground/80">
                  <Clock className="size-2.5" />
                  <span>Completed in 2,418ms with 0 hallucination alerts</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Final Response Preview */}
        <div className="pt-2 text-foreground text-sm leading-relaxed">
          <div className="typeset typeset-chat [&>code]:rounded-sm [&>code]:bg-muted [&>code]:px-1 [&>code]:py-0.5 [&>code]:text-xs [&>p:last-child]:mb-0 [&>p]:mb-2 [&>strong]:font-semibold">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {`Here is the requested solution. The reasoning above validated that all **dependencies** are strictly contained, follow semantic design tokens, and meet \`WCAG 2.2\` standards.`}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
