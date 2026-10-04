/**
 * @title "Spotlight Carousel Testimonial"
 * @description "Editorial spotlight quote paired with an interactive portrait carousel, author info, and smooth transitions."
 */
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";

const TESTIMONIALS = [
  {
    id: "alexa-torres",
    quote:
      "UnseenUI cut our UI design-to-production cycle in half. The micro-interactions and atomic tokens are calibrated so cleanly that our front-end velocity skyrocketed from day one.",
    author: "Alexa Torres",
    role: "VP of Product Engineering",
    company: "LinearFlow HQ",
    avatar:
      "https://images.unsplash.com/photo-1635046778483-c190a4bb49c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHBvcnRyYWl0JTIwbWVufGVufDB8fDB8fHww",
  },
  {
    id: "marcus-vance",
    quote:
      "The accessibility standards and semantic tokens saved us hundreds of engineering hours during our SOC2 & WCAG audits. It feels like having a senior staff design engineer on the team.",
    author: "Marcus Vance",
    role: "Chief Technology Officer",
    company: "Aether Dynamics",
    avatar:
      "https://images.unsplash.com/photo-1692197393247-c76e1bd8f29e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fHBvcnRyYWl0JTIwbWVufGVufDB8fDB8fHww",
  },
  {
    id: "elena-rostova",
    quote:
      "Most component libraries feel bloated or generic. UnseenUI strikes the rare balance of editorial luxury aesthetics and strict zero-bloat modularity.",
    author: "Elena Rostova",
    role: "Head of Brand Experience",
    company: "Verve Studio",
    avatar:
      "https://images.unsplash.com/photo-1600603406200-5b2a104684ac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cG9ydHJhaXQlMjBtYW58ZW58MHx8MHx8fDA%3D",
  },
];

export default function Testimonials03() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeTestimonial = TESTIMONIALS[currentIndex];

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const intervalId = setInterval(handleNext, 4000);
    return () => {
      clearInterval(intervalId);
    };
  }, [currentIndex, handleNext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handlePrev, handleNext]);

  return (
    <section className="w-full px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6 md:p-8 lg:p-12 shadow-xs">
        <Image
          src="https://images.unsplash.com/photo-1691929434931-bb3c47682e62?w=1200&auto=format&fit=crop&q=80"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1200px"
          className="pointer-events-none absolute inset-0 z-0 object-cover "
        />

        <div className="relative z-10 rounded-xl sm:rounded-2xl bg-card/95 backdrop-blur-xs p-5 sm:p-8 md:p-10 border border-border/50">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}>
              {/* Spotlight Quote & Portrait */}
              <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-6 sm:gap-8 pt-2 sm:pt-4">
                <div className="w-full flex-1 overflow-hidden">
                  <motion.div
                    initial={{ transform: `translateY(${direction * 10}px)` }}
                    animate={{ transform: "translateY(0px)" }}
                    exit={{ transform: `translateY(${-direction * 10}px)` }}
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}>
                    <blockquote className="font-medium text-foreground text-lg sm:text-xl lg:text-2xl leading-relaxed tracking-tight">
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </blockquote>
                  </motion.div>
                </div>

                {/* Portrait display: shown on all screens with appropriate responsive dimensions */}
                <div className="relative aspect-[16/9] sm:aspect-[4/3] md:aspect-[4/5] w-full md:w-56 lg:w-72 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border border-border/70">
                  <motion.div
                    initial={{ transform: "scale(0.97)" }}
                    animate={{ transform: "scale(1)" }}
                    exit={{ transform: "scale(0.97)" }}
                    transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                    className="relative size-full">
                    <Image
                      src={activeTestimonial.avatar}
                      alt={activeTestimonial.author}
                      fill
                      sizes="(max-width: 768px) 100vw, 288px"
                      className="object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Author info & controls section */}
              <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-border/40">
                {/* Author Bio */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="relative size-10 sm:size-12 shrink-0 overflow-hidden rounded-full border border-border">
                    <Image
                      src={activeTestimonial.avatar}
                      alt={activeTestimonial.author}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-foreground text-sm sm:text-base leading-snug truncate">
                      {activeTestimonial.author}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm truncate">
                      {activeTestimonial.role} &middot;{" "}
                      <span className="text-foreground/80">{activeTestimonial.company}</span>
                    </p>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2">
                  <span className="text-nowrap text-muted-foreground text-xs font-mono order-first sm:order-none">
                    0{currentIndex + 1} / 0{TESTIMONIALS.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full border border-border bg-background transition-transform duration-150 active:scale-95"
                      onClick={handlePrev}
                      aria-label="Previous testimonial">
                      <ChevronLeft className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full border border-border bg-background transition-transform duration-150 active:scale-95"
                      onClick={handleNext}
                      aria-label="Next testimonial">
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
