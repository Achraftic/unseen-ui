/**
 * @title "Interactive Chatbot Demo Section"
 * @description "Hero showcase block with ambient gradient glows, simulated typewriter prompt, floating guest cursor, and tactile action controls."
 */
"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArchiveIcon, MousePointer2, Paperclip, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const EXAMPLE_PROMPT =
  "Find me tutoring centers in London that teach Mathematics and prepare a personalized email sequence...";

export default function ChatDemo01() {
  const [displayedCount, setDisplayedCount] = React.useState(0);

  // Typewriter effect cycle
  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index > EXAMPLE_PROMPT.length + 20) {
        index = 0;
      }
      setDisplayedCount(Math.min(index, EXAMPLE_PROMPT.length));
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex w-full flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-8 sm:py-16">
      {/* ── Ambient Background Glows ── */}
      <div className="absolute bottom-0 h-[450px] w-[140px] origin-bottom-right translate-x-[20%] rotate-[35deg] rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute bottom-0 h-[450px] w-[140px] origin-bottom-left -translate-x-[20%] -rotate-[35deg] rounded-full bg-secondary/40 blur-[100px]" />

      {/* ── Headline & Copy ── */}
      <div className="relative z-10 mb-12 flex flex-col gap-3 text-center">
        <h2 className="font-normal text-3xl text-foreground tracking-tight sm:text-4xl">
          Experience the power of AI <br className="hidden sm:inline" />
          <span className="font-light text-primary italic">just ask what you need</span>
        </h2>

        <p className="mx-auto max-w-md text-muted-foreground text-sm leading-relaxed sm:text-base">
          Interact with your data using natural language. It's as simple as chatting with a
          colleague.
        </p>
      </div>

      {/* ── Glowing Chatbot Card with Floating Cursor ── */}
      <div className="relative z-10 mx-auto w-full max-w-3xl">
        {/* Floating Guest Cursor Animation */}
        <motion.div
          animate={{
            x: [20, 120, 240, 280, 20],
            y: [120, 60, 60, 30, 120],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute z-20 hidden flex-col items-start sm:flex">
          <MousePointer2 className="size-5 fill-secondary text-secondary drop-shadow-md" />
          <div className="-mt-1 ml-3 rounded-full rounded-tl-none bg-secondary px-2 py-0.5 font-semibold text-[10px] text-secondary-foreground tracking-wide shadow-xs">
            Guest
          </div>
        </motion.div>

        {/* Input Card Container */}
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-4 shadow-xl backdrop-blur-md sm:p-6">
          <div className="rounded-2xl border border-border/40 bg-muted/40 p-4 shadow-xs backdrop-blur-xl">
            {/* Prompt Typewriter Display */}
            <div className="flex min-h-24 w-full items-start text-foreground text-sm leading-relaxed sm:text-base">
              <span className="inline-block align-middle">
                {EXAMPLE_PROMPT.slice(0, displayedCount)}
                <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-primary align-middle" />
              </span>
            </div>

            {/* Bottom Actions Bar */}
            <div className="mt-3 flex flex-col items-stretch justify-between gap-3 border-border/40 border-t pt-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  size="icon"
                  variant="outline"
                  className="size-8 rounded-full border-border/60 bg-background hover:bg-background/80"
                  title="Attach documents"
                  aria-label="Attach documents">
                  <Paperclip className="size-3.5 text-muted-foreground" />
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5 rounded-full border-border/60 bg-background px-3 font-normal text-xs hover:bg-background/80">
                  <ArchiveIcon className="size-3.5 text-muted-foreground" />
                  <span>Tools</span>
                </Button>
              </div>

              <div className="flex items-center justify-end">
                <Button
                  size="icon"
                  className="relative size-9 overflow-hidden rounded-full bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 active:scale-95"
                  title="Send message"
                  aria-label="Send message">
                  <span className="absolute bottom-0 -z-10 h-2 w-full rotate-8 bg-white/20 blur-xs" />
                  <SendHorizontal className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
