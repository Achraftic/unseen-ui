/**
 * @title "Interactive Career Journey Timeline"
 * @description "Vertical milestone timeline with period badges, organization indicators, and technology tag chips."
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
    organization: "Institute of Technology",
    location: "Honors Graduate",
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
    <div className="w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
            Experience and Milestones
          </h2>
          <p className="mt-1 text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Professional roles, engineering milestones, and academic foundation.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex w-full items-center justify-center rounded-lg border border-border bg-muted/40 p-1 text-xs sm:w-auto sm:justify-start">
          {(["all", "work", "education"] as const).map((key) => (
            <Button
              key={key}
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFilter(key)}
              className={cn(
                "h-7 flex-1 rounded-md px-2.5 py-1 font-medium text-xs capitalize transition-colors sm:flex-initial",
                filter === key
                  ? "bg-card text-foreground shadow-xs hover:bg-card hover:text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}>
              {key === "all" ? "All" : key === "work" ? "Industry" : "Academic"}
            </Button>
          ))}
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative space-y-8 border-border/70 border-l pl-6 sm:pl-8">
        {filteredItems.map((item) => {
          const Icon = item.type === "work" ? (item.current ? Laptop : Briefcase) : GraduationCap;

          return (
            <div key={item.id} className="group relative">
              {/* Bullet Node */}
              <div
                className={cn(
                  "absolute top-1.5 -left-[31px] flex size-7 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[39px] sm:size-8",
                  item.current
                    ? "border-[#0055FF] bg-[#0055FF] text-white shadow-xs"
                    : "border-border bg-card text-muted-foreground group-hover:border-foreground/40 group-hover:text-foreground",
                )}>
                <Icon className="size-3.5" />
              </div>

              {/* Timeline Card */}
              <div className="rounded-2xl border border-border bg-card p-4 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-base text-foreground tracking-tight">
                      {item.role}
                    </span>
                    {item.current && (
                      <span className="rounded-md border border-[#0055FF]/30 bg-[#0055FF]/10 px-2 py-0.5 font-medium text-[#0055FF] text-[11px] dark:text-[#38bdf8]">
                        Active
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-muted-foreground text-xs">{item.period}</span>
                </div>

                <div className="mt-1 flex items-center gap-1.5 text-muted-foreground text-xs">
                  <span className="font-medium text-foreground/90">{item.organization}</span>
                  <span>•</span>
                  <span>{item.location}</span>
                </div>

                <p className="mt-3 text-muted-foreground text-xs leading-relaxed sm:text-sm">
                  {item.description}
                </p>

                {/* Skill Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border/80 bg-muted/50 px-2 py-0.5 font-medium text-[11px] text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
