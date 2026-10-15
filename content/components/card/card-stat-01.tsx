/**
 * @title "Analytical Stat Card"
 * @description "Dashboard metric card with icon indicator, percentage badge, and large typographic display with subtle blue hover glow."
 */
"use client";

import type * as React from "react";
import { TrendingUp, Users, DollarSign, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatItem {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ElementType;
}

const STATS: StatItem[] = [
  {
    title: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    isPositive: true,
    icon: DollarSign,
  },
  {
    title: "Active Subscriptions",
    value: "2,420",
    change: "+8.2%",
    isPositive: true,
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "4.35%",
    change: "-1.1%",
    isPositive: false,
    icon: Activity,
  },
];

export default function CardStat01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="group relative flex flex-col justify-between rounded-2xl border border-border/70 bg-card p-4 text-card-foreground shadow-xs transition-all duration-200 hover:border-[#0055FF]/40 hover:shadow-[#0055FF]/10 hover:shadow-sm sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-normal text-muted-foreground text-xs">{stat.title}</span>
                <div
                  aria-hidden="true"
                  className="flex size-8 items-center justify-center rounded-lg border border-border/70 bg-muted/40 text-muted-foreground transition-colors group-hover:border-[#0055FF]/40 group-hover:text-[#0055FF]">
                  <Icon className="size-4" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="font-normal text-2xl text-foreground tabular-nums tracking-tight sm:text-3xl lg:text-4xl">
                  {stat.value}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium text-xs tabular-nums",
                    stat.isPositive
                      ? "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                      : "bg-destructive/15 text-destructive dark:bg-destructive/20",
                  )}>
                  {stat.isPositive && <TrendingUp className="size-3" aria-hidden="true" />}
                  <span className="sr-only">
                    {stat.isPositive ? "Increased by " : "Decreased by "}
                  </span>
                  <span>{stat.change}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
