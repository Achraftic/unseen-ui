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

export default function StatCard01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="group relative flex flex-col justify-between rounded-xl border border-border/70 bg-card p-6 shadow-xs transition-all duration-200 hover:border-[oklch(0.55_0.22_256)]/40 hover:shadow-[oklch(0.55_0.22_256)]/10 hover:shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-normal text-muted-foreground text-xs">{stat.title}</span>
                <div className="flex size-8 items-center justify-center rounded-lg border border-border/70 bg-muted/40 text-muted-foreground transition-colors group-hover:border-[oklch(0.55_0.22_256)]/40 group-hover:text-[oklch(0.55_0.22_256)]">
                  <Icon className="size-4" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="font-normal text-3xl text-foreground tracking-tight sm:text-4xl">
                  {stat.value}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium text-xs",
                    stat.isPositive
                      ? "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                      : "bg-destructive/15 text-destructive dark:bg-destructive/20",
                  )}>
                  {stat.isPositive && <TrendingUp className="size-3" />}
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
