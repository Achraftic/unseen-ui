/**
 * @title "Split FAQ Grid"
 * @description "Clean split layout FAQ section with bold headline, contact CTA, and toggleable question cards."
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
      "We provide authentication forms, headers, hero sections, stats cards, tables, sidebars, and dialog modals designed for production SaaS apps.",
  },
  {
    id: "2",
    question: "How easily can I customize the themes?",
    answer:
      "Every component is completely unstyled by default and uses Tailwind CSS tokens, so you can change typography, radius, and color palettes effortlessly.",
  },
  {
    id: "3",
    question: "Can I use these blocks in commercial client projects?",
    answer:
      "Yes. The blocks are fully open-source and free to use in personal, open-source, and commercial client deliverables.",
  },
  {
    id: "4",
    question: "Do you support Next.js Server Components and React 19?",
    answer:
      "Yes, all components are tested with the latest Next.js App Router and React 19, supporting streaming SSR and client interactivity.",
  },
];

export default function FAQ02() {
  const [openItem, setOpenItem] = React.useState<string | null>("1");

  return (
    <section className="w-full py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-5">
            <span className="font-medium text-primary text-xs uppercase tracking-wider">
              Answers & Guidance
            </span>
            <h2 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Everything you need to know about our component architecture, installation methods,
              and customization.
            </p>
            <div>
              <Button size="lg" className="w-full rounded-xl sm:w-auto">
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq) => {
              const isOpen = openItem === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-border bg-card text-card-foreground p-4 transition-all sm:p-5">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setOpenItem(isOpen ? null : faq.id)}
                    className="flex h-auto w-full items-center justify-between gap-3 whitespace-normal p-0 text-left font-medium text-foreground text-sm hover:bg-transparent sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-primary",
                      )}
                    />
                  </Button>
                  {isOpen && (
                    <p className="mt-3 text-muted-foreground text-xs leading-relaxed sm:text-sm">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
