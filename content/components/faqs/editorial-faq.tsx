/**
 * @title "Editorial Split FAQ"
 * @description "Asymmetrical split FAQ section featuring an editorial introduction card with an accent CTA and an expanding rounded accordion."
 * @new
 */
"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Who are you and what do you build?",
    answer:
      "I am a Software Developer and AI Systems Engineer building responsive, intelligent web applications and production-ready architectures.",
  },
  {
    question: "What core technologies do you specialize in?",
    answer:
      "I work with React 19, Next.js 15, TypeScript, FastAPI, Node.js, Python, PostgreSQL, Redis, Docker, Tailwind CSS, and vector embeddings.",
  },
  {
    question: "How do you handle team collaboration and workflow?",
    answer:
      "I collaborate with developers, designers, and product leaders using Git, modern CI/CD pipelines, and Agile Scrum methodologies.",
  },
  {
    question: "Can I inspect your past projects and source code?",
    answer:
      "Yes! You can explore live demos and open-source repositories showcasing clean architectures, APIs, and accessible component blocks.",
  },
  {
    question: "Are you open to contract or full-time opportunities?",
    answer:
      "Yes, I am actively open to Frontend, Full-Stack, and AI Web opportunities across full-time engineering and high-impact advisory contracts.",
  },
  {
    question: "How can I get in touch to start a project?",
    answer:
      "You can send an email to hello@example.com or submit a project brief through the contact form to discuss scope and timelines.",
  },
];

export default function Faq03() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);

  const handleToggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="w-full max-w-6xl p-2 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        {/* Editorial Left Card */}
        <div className="border-border/60 bg-card text-card-foreground flex flex-1 flex-col justify-between gap-6 rounded-3xl border p-4 sm:p-8 md:p-10">
          <div className="space-y-3">
            <span className="text-xs font-medium tracking-widest text-[#FB4623] uppercase">
              FAQ
            </span>
            <h2 className="text-foreground text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
              Questions, <span className="text-[#FB4623]">Answers</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              Answers to common questions to help you understand our development process, technical
              stack, and how we collaborate effectively together.
            </p>
          </div>

          <div>
            <Button
              size="lg"
              className="h-11 w-full rounded-xl border border-[#FB4623] bg-[#FB4623] px-7 font-medium text-white transition-all hover:bg-[#E53E1F] active:translate-y-px sm:w-auto"
              asChild>
              <a href="mailto:hello@example.com">Contact Us</a>
            </Button>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="border-border/50 bg-muted/40 flex flex-1 flex-col gap-4 rounded-3xl border p-3 sm:p-6 md:p-8">
          <p className="text-foreground text-center text-lg font-medium sm:text-xl md:text-2xl">
            Your Questions, Answered
          </p>

          <div className="space-y-3">
            {faqs.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={index}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleToggle(index);
                    }
                  }}
                  onClick={() => handleToggle(index)}
                  className="group border-border/50 bg-card/80 hover:bg-card cursor-pointer rounded-2xl border p-4 transition-all duration-200 hover:border-[#FB4623]/40 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-foreground text-sm font-medium sm:text-base">
                      {item.question}
                    </h3>
                    <Plus
                      className={cn(
                        "text-muted-foreground group-hover:text-foreground size-4.5 shrink-0 transition-transform duration-200",
                        isActive && "rotate-45 text-[#FB4623] group-hover:text-[#FB4623]",
                      )}
                    />
                  </div>

                  {/* Animated Answer Body */}
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out",
                      isActive ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}>
                    <div className="overflow-hidden">
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
