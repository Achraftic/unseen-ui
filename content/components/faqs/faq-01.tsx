/**
 * @title "Accordion FAQ"
 * @description "Two-column FAQ section featuring an introduction card and an interactive question accordion."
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
      "Yes! Every component uses standard Tailwind CSS classes and CSS variables, allowing you to modify padding, colors, fonts, and borders instantly.",
  },
  {
    question: "Is dark mode supported out of the box?",
    answer:
      "Yes, all components are built using semantic theme tokens (e.g. background, foreground, muted, border) that respond seamlessly to next-themes.",
  },
  {
    question: "Are these components accessible?",
    answer:
      "Yes. Interactive primitives are built on top of Radix UI primitives ensuring standard keyboard navigation and ARIA attributes.",
  },
];

export default function FAQ01() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);

  const handleToggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="w-full py-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        {/* Intro Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 lg:col-span-5">
          <div className="space-y-4">
            <span className="font-medium text-xs text-primary uppercase tracking-wider">
              Help & Support
            </span>
            <h2 className="font-medium text-3xl tracking-tight text-foreground sm:text-4xl">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Find fast answers to common questions about component usage, licensing, and customization.
            </p>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs text-muted-foreground mb-3">Still have questions?</p>
            <Button variant="outline" className="w-full sm:w-auto">
              Contact Support
            </Button>
          </div>
        </div>

        {/* Accordion Column */}
        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={cn(
                  "overflow-hidden rounded-2xl border border-border bg-card transition-colors",
                  isOpen ? "border-primary/40 bg-accent/30" : "hover:border-border/80"
                )}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  className="flex w-full items-center justify-between p-5 text-left font-medium text-sm text-foreground sm:text-base"
                >
                  <span>{faq.question}</span>
                  <Plus
                    className={cn(
                      "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-45 text-primary"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-muted-foreground sm:text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
