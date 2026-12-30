/**
 * @title "Editorial Split FAQ"
 * @description "Asymmetrical split FAQ section with a sticky editorial card, warm vermilion CTA, and smooth accessible accordion."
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
      "Yes. You can explore live demos and open-source repositories covering application architecture, APIs, and accessible component blocks.",
  },
  {
    question: "Are you open to contract or full-time opportunities?",
    answer:
      "Yes. I am open to Frontend, Full-Stack, and AI Web roles across full-time engineering and advisory contracts.",
  },
  {
    question: "How can I get in touch to start a project?",
    answer:
      "You can send an email to hello@example.com or submit a project brief through the contact form to discuss scope and timelines.",
  },
];

export default function EditorialFaq() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);
  const baseId = React.useId();

  const handleToggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Editorial Left Card */}
        <div className="bg-card text-card-foreground flex flex-col justify-between gap-10 rounded-3xl p-6 sm:p-8 lg:sticky lg:top-8 lg:col-span-5">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#D9381A] dark:text-[#FB4623]">Support</p>
            <h2 className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl">
              Questions, <span className="text-[#D9381A] dark:text-[#FB4623]">answers</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              Answers to common questions about the development process, technical stack, and how we
              collaborate together.
            </p>
          </div>

          <div>
            <Button
              size="lg"
              className="h-11 w-full rounded-xl bg-[#D9381A] px-6 font-medium text-[#FFFFFF] transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] sm:w-auto [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#C43114]"
              asChild>
              <a href="mailto:hello@example.com">Contact us</a>
            </Button>
          </div>
        </div>

        {/* Right Accordion Plate */}
        <div className="bg-muted/60 rounded-3xl p-3 sm:p-4 lg:col-span-7">
          <div className="space-y-2">
            {faqs.map((item, index) => {
              const isActive = activeIndex === index;
              const triggerId = `${baseId}-trigger-${index}`;
              const panelId = `${baseId}-panel-${index}`;

              return (
                <div
                  key={item.question}
                  data-state={isActive ? "open" : "closed"}
                  className={cn(
                    "bg-card text-card-foreground overflow-hidden rounded-2xl transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
                    isActive
                      ? "bg-card"
                      : "bg-card/75 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card",
                  )}>
                  <h3>
                    <Button
                      id={triggerId}
                      type="button"
                      variant="ghost"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => handleToggle(index)}
                      className="text-foreground flex h-auto w-full items-center justify-between gap-4 p-5 text-left text-sm font-medium whitespace-normal transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-transparent sm:px-6 sm:py-5 sm:text-base">
                      <span>{item.question}</span>
                      <Plus
                        aria-hidden="true"
                        className={cn(
                          "text-muted-foreground size-4 shrink-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                          isActive && "rotate-45 text-[#D9381A] dark:text-[#FB4623]",
                        )}
                      />
                    </Button>
                  </h3>

                  {/* Animated Answer Body */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity,visibility] duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity,visibility] motion-reduce:duration-150",
                      isActive
                        ? "visible grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0",
                    )}>
                    <div className="overflow-hidden">
                      <p
                        className={cn(
                          "text-muted-foreground px-5 pb-5 text-sm leading-relaxed transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:transition-none sm:px-6 sm:pb-6",
                          isActive ? "translate-y-0" : "-translate-y-1",
                        )}>
                        {item.answer}
                      </p>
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
