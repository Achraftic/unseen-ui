/**
 * @title "Interactive Career Journey Timeline"
 * @description "Centered vertical milestone timeline with period badges, organization indicators, and technology tag chips."
 */
"use client";

import * as React from "react";
import { Briefcase, GraduationCap, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  skills: string[];
  type: "work" | "education";
  current?: boolean;
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "lead-dev",
    period: "2024 (Present)",
    role: "Senior Frontend Engineer",
    organization: "Nexus Labs",
    location: "Remote",
    description:
      "Architecting enterprise design systems, high-concurrency client dashboards, and accessible Radix UI component blocks with Next.js App Router.",
    skills: ["Next.js 16", "React 19", "Tailwind CSS v4", "TypeScript", "Turbopack"],
    type: "work",
    current: true,
  },
  {
    id: "fullstack",
    period: "2022 (2024)",
    role: "Full Stack Engineer",
    organization: "CloudScale Software",
    location: "San Francisco, CA",
    description:
      "Engineered automated prospect enrichment pipelines, REST and GraphQL APIs, and real-time messaging services with PostgreSQL.",
    skills: ["React", "Node.js", "PostgreSQL", "Docker", "Redis"],
    type: "work",
  },
  {
    id: "bs-cs",
    period: "2018 (2022)",
    role: "B.S. in Computer Science",
    organization: "University of California",
    location: "Berkeley, CA",
    description:
      "Specialized in distributed systems, algorithms, human-computer interaction, and UI design systems.",
    skills: ["Data Structures", "Computer Systems", "UI UX Research"],
    type: "education",
  },
];

export default function Timeline01() {
  const [filter, setFilter] = React.useState<"all" | "work" | "education">("all");

  const filteredItems = TIMELINE_DATA.filter((item) =>
    filter === "all" ? true : item.type === filter,
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-2 py-6 sm:px-6 sm:py-14">
      {/* Header */}
      <div className="mb-10 flex flex-col items-center justify-between gap-6 text-center sm:mb-16">
        <div className="space-y-1.5">
          <h2 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
            Experience and Milestones
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Professional roles, engineering milestones, and academic foundation.
          </p>
        </div>

        {/* Filter Pills with Hairline Border */}
        <div className="flex items-center justify-center rounded-xl border border-border bg-muted/30 p-1 text-xs">
          {(["all", "work", "education"] as const).map((key) => (
            <Button
              key={key}
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFilter(key)}
              className={cn(
                "h-8 rounded-lg px-3.5 py-1 font-medium text-xs capitalize shadow-none transition-all",
                filter === key
                  ? "bg-card text-card-foreground shadow-none hover:bg-card hover:text-card-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}>
              {key === "all" ? "All" : key === "work" ? "Industry" : "Academic"}
            </Button>
          ))}
        </div>
      </div>

      {/* Centered Timeline Stream */}
      <div className="relative space-y-12 sm:space-y-16">
        {/* Continuous Center Vertical Line (md+) and Left Vertical Line (mobile) */}
        <div className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

        {filteredItems.map((item, index) => {
          const Icon = item.type === "work" ? (item.current ? Laptop : Briefcase) : GraduationCap;
          const isEven = index % 2 === 0;

          return (
            <div
              key={item.id}
              className={cn(
                "relative flex flex-col pl-10 sm:pl-12 md:pl-0",
                "md:flex-row md:items-center",
                isEven ? "md:flex-row-reverse" : "md:flex-row",
              )}>
              {/* Bullet Node centered over the middle line */}
              <div
                className={cn(
                  "absolute top-6 left-4 z-10 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-200 sm:size-9",
                  "md:top-1/2 md:left-1/2 md:-translate-y-1/2",
                  item.current
                    ? "border-primary bg-primary text-primary-foreground shadow-none"
                    : "border-border bg-card text-muted-foreground shadow-none",
                )}>
                <Icon className="size-4" />
              </div>

              {/* Timeline Card */}
              <div
                className={cn(
                  "w-full md:w-[calc(50%-2.5rem)]",
                  isEven ? "md:mr-auto" : "md:ml-auto",
                )}>
                <div className="rounded-3xl border border-border bg-card p-4 text-card-foreground shadow-none transition-colors duration-200 hover:border-foreground/20 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-medium text-foreground text-lg tracking-tight sm:text-xl">
                        {item.role}
                      </span>
                      {item.current && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-medium text-[11px] text-primary">
                          Active
                        </span>
                      )}
                    </div>
                    <span className="text-muted-foreground text-xs sm:text-sm">{item.period}</span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                    <span className="font-medium text-foreground">{item.organization}</span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>

                  <p className="mt-4 text-muted-foreground text-xs leading-relaxed sm:text-sm">
                    {item.description}
                  </p>

                  {/* Skill Chips */}
                  <div className="mt-6 flex flex-wrap gap-2 pt-1">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-muted/20 px-2.5 py-1 font-medium text-[11px] text-muted-foreground">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
