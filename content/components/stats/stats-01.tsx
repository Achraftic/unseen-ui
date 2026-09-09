/**
 * @title "KPI Metrics Cards"
 * @description "Dashboard metric stat cards with change percentages, trending indicators, and time period footers."
 */
"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";

export default function Stats01() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      isPositive: true,
      description: "+$8,240 from last month",
    },
    {
      title: "Active Subscriptions",
      value: "+2,350",
      change: "+180.1%",
      isPositive: true,
      description: "Consistent user expansion",
    },
    {
      title: "Sales Volume",
      value: "+12,234",
      change: "+19.0%",
      isPositive: true,
      description: "+4.5% compared to Q2",
    },
    {
      title: "Churn Rate",
      value: "1.42%",
      change: "-4.2%",
      isPositive: true, // Churn going down is positive
      description: "0.2% below annual target",
    },
  ];

  return (
    <div className="w-full py-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="rounded-2xl border border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardDescription className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {stat.title}
              </CardDescription>
              <Badge
                variant={stat.isPositive ? "success" : "destructive"}
                className="gap-1 text-xs font-normal"
              >
                {stat.isPositive ? (
                  <TrendingUp className="size-3" />
                ) : (
                  <TrendingDown className="size-3" />
                )}
                <span>{stat.change}</span>
              </Badge>
            </CardHeader>
            <div className="px-6 py-1">
              <CardTitle className="font-medium text-2xl tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </CardTitle>
            </div>
            <CardFooter className="pt-2 text-xs text-muted-foreground">
              {stat.description}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
