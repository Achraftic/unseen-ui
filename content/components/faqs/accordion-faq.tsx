/**
 * @title "Accordion FAQ"
 * @description "Two-column FAQ section with a sticky intro card and a smooth, accessible question accordion."
 */
"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "How do I install and use these components?",
    answer:
      "You can copy and paste the component source directly into your project, or use the shadcn CLI command to add it automatically to your components folder.",
  },
  {
    question: "Do I need to install a heavy component library package?",
    answer:
      "No. You own the code completely. There are no proprietary wrapper libraries to maintain or keep in sync.",
  },
  {
    question: "Can I customize the styling with Tailwind CSS?",
    answer:
      "Yes. Every component uses standard Tailwind CSS classes and CSS variables, allowing you to modify padding, colors, fonts, and radii directly.",
  },
  {
    question: "Is dark mode supported out of the box?",
    answer:
      "Yes. All components use semantic theme tokens (background, foreground, muted, accent) that respond automatically to next-themes.",
  },
  {
    question: "Are these components accessible?",
    answer:
      "Yes. Interactive controls follow standard keyboard navigation, focus management, and ARIA disclosure attributes.",
  },
];

export default function AccordionFaq() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);
  const baseId = React.useId();

  const handleToggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Intro Card */}
        <div className="bg-card text-card-foreground flex flex-col justify-between gap-10 rounded-3xl p-6 sm:p-8 lg:sticky lg:top-8 lg:col-span-5">
          <div className="space-y-4">
            <h2 className="text-card-foreground text-3xl font-medium tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              Common answers about component installation, licensing, and theme customization.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-muted-foreground text-xs">Still have questions?</p>
            <Button
              variant="outline"
              className="h-10 w-full rounded-xl transition-[color,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] sm:w-auto">
              Contact support
            </Button>
          </div>
        </div>

        {/* Accordion Column */}
        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            const triggerId = `${baseId}-trigger-${index}`;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <div
                key={faq.question}
                data-state={isOpen ? "open" : "closed"}
                className={cn(
                  "text-card-foreground overflow-hidden rounded-2xl transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
                  isOpen
                    ? "bg-accent text-accent-foreground"
                    : "bg-card [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent/70",
                )}>
                <h3>
                  <Button
                    id={triggerId}
                    type="button"
                    variant="ghost"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(index)}
                    className="flex h-auto w-full items-center justify-between gap-4 p-5 text-left text-sm font-medium whitespace-normal text-current transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-transparent sm:px-6 sm:py-5 sm:text-base">
                    <span>{faq.question}</span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "text-muted-foreground size-4 shrink-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                        isOpen && "text-foreground rotate-45",
                      )}
                    />
                  </Button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity,visibility] duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity,visibility] motion-reduce:duration-150",
                    isOpen
                      ? "visible grid-rows-[1fr] opacity-100"
                      : "invisible grid-rows-[0fr] opacity-0",
                  )}>
                  <div className="overflow-hidden">
                    <p
                      className={cn(
                        "text-muted-foreground px-5 pb-5 text-sm leading-relaxed transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:transition-none sm:px-6 sm:pb-6",
                        isOpen ? "translate-y-0" : "-translate-y-1",
                      )}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
