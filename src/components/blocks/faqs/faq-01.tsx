"use client";
import { Plus } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
export const faqs = [
  {
    question: "Who are you?",
    answer:
      "I'm Achraf Tichirra, a Software Developer building responsive and user-friendly web applications.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "I work with JavaScript, React.js, Next.js, Laravel, Django, Tailwind CSS, and also explore data science with Python and ML.",
  },
  {
    question: "Do you work well in teams?",
    answer:
      "Yes! I collaborate with developers, designers, and product managers using Git and Agile practices.",
  },
  {
    question: "Can I see your projects?",
    answer: "Sure! Check out my projects on my portfolio or visit my GitHub for more examples.",
  },
  {
    question: "Are you open to freelance or full-time opportunities?",
    answer: "Yes, I’m open to both freelance projects and full-time roles.",
  },
  {
    question: "How can I contact you?",
    answer: "You can reach me via email at achraftichirra3@gmail.com or phone at 0771054446.",
  },
];

export default function FAQ01() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);

  const handleToggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="my-sections flex flex-wrap gap-7">
      <div className="h-max flex-1 space-y-3 rounded-3xl bg-muted px-7 py-10 outline-8 outline-muted-foreground/5 dark:outline-muted-foreground/15">
        <h4 className="font-light text-xl">FAQ</h4>
        <h1 className="text-4xl capitalize md:text-5xl">
          Questions,
          <span className="text-primary"> Answers</span>{" "}
        </h1>
        <p className="text-lg text-muted-foreground md:text-xl">
          Answers to common questions to help you understand the process and how we can work
          together
        </p>
        <Button size="lg" asChild>
          <a href="mailto:achraftichirra3@gmail.com">Email me</a>
        </Button>
      </div>
      <div className="flex-1 space-y-7 rounded-3xl bg-muted px-3 py-10 max-lg:min-w-full md:px-5">
        <h1 className="text-center text-2xl md:text-3xl">Your Questions, Answered</h1>

        <div className="grid gap-4">
          {faqs.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                onClick={() => handleToggle(index)}
                className={cn(
                  "overflow-hidden rounded-3xl bg-background p-4 transition-all duration-300 ease-in-out dark:bg-background/50",
                )}>
                <div className="flex justify-between gap-2">
                  <h3 className="font-medium sm:text-lg md:text-xl">{item.question}</h3>
                  <Plus
                    className={cn(
                      "shrink-0 cursor-pointer transition-transform",
                      isActive ? "rotate-45" : "",
                    )}
                  />
                </div>

                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300 ease-in-out",
                    isActive ? "mt-2 max-h-40 opacity-100" : "max-h-0 opacity-0",
                  )}>
                  <p className="text-muted-foreground max-md:text-sm">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
