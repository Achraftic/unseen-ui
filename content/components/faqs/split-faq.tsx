/**
 * @title "Split FAQ Grid"
 * @description "Borderless split layout FAQ section with a sticky intro column and smooth, accessible question disclosures."
 */
"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    id: "1",
    question: "What types of design patterns and blocks are included?",
    answer:
      "Authentication forms, headers, hero sections, stats cards, tables, sidebars, and dialog modals built for production web apps.",
  },
  {
    id: "2",
    question: "How easily can I customize the themes?",
    answer:
      "Every component uses standard Tailwind CSS tokens, so you can adjust typography, radius, and colors directly in your theme.",
  },
  {
    id: "3",
    question: "Can I use these blocks in commercial client projects?",
    answer:
      "Yes. The blocks are open-source and free to use in personal, open-source, and commercial client deliverables.",
  },
  {
    id: "4",
    question: "Do you support Next.js Server Components and React 19?",
    answer:
      "Yes. All components are tested with the Next.js App Router and React 19, supporting streaming SSR and client interactivity.",
  },
];

export default function SplitFaq() {
  const [openItem, setOpenItem] = React.useState<string | null>("1");
  const baseId = React.useId();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Column */}
        <div className="space-y-6 lg:sticky lg:top-8 lg:col-span-5">
          <div className="space-y-3">
            <p className="text-muted-foreground text-sm font-medium">Answers and guidance</p>
            <h2 className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              Everything you need to know about our component architecture, installation methods,
              and customization.
            </p>
          </div>
          <div>
            <Button
              size="lg"
              className="w-full rounded-xl transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] sm:w-auto">
              Get in touch
            </Button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((faq) => {
            const isOpen = openItem === faq.id;
            const triggerId = `${baseId}-trigger-${faq.id}`;
            const panelId = `${baseId}-panel-${faq.id}`;

            return (
              <div
                key={faq.id}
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
                    onClick={() => setOpenItem(isOpen ? null : faq.id)}
                    className="text-foreground flex h-auto w-full items-center justify-between gap-4 p-5 text-left text-sm font-medium whitespace-normal transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-transparent sm:px-6 sm:py-5 sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "text-muted-foreground size-4 shrink-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                        isOpen && "text-foreground rotate-180",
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
