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
        <div className="bg-card text-card-foreground flex flex-col justify-between rounded-3xl p-4 sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <h2 className="text-card-foreground text-3xl font-medium tracking-tight sm:text-4xl">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Find fast answers to common questions about component usage, licensing, and
              customization.
            </p>
          </div>

          <div className="mt-6 pt-2">
            <p className="text-muted-foreground mb-3 text-xs">Still have questions?</p>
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
                key={faq.question}
                className={cn(
                  "bg-card text-card-foreground overflow-hidden rounded-2xl transition-colors",
                  isOpen
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent hover:text-accent-foreground",
                )}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => handleToggle(index)}
                  className="flex h-auto w-full items-center justify-between gap-3 p-4 text-left text-sm font-medium whitespace-normal text-current hover:bg-transparent sm:p-5 sm:text-base">
                  <span>{faq.question}</span>
                  <Plus
                    className={cn(
                      "text-muted-foreground size-4 shrink-0 transition-transform duration-200",
                      isOpen && "text-primary rotate-45",
                    )}
                  />
                </Button>
                {isOpen && (
                  <div className="text-muted-foreground px-4 pb-4 text-xs leading-relaxed sm:px-5 sm:pb-5 sm:text-sm">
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
