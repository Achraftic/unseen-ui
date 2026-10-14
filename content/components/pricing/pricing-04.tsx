/**
 * @title "Capsule Tier Pricing"
 * @description "Modern subscription plans with inner gradient pill cards, billing cycle toggle, and bold action triggers."
 */
"use client";

import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export default function Pricing04() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("annually");

  const plans = [
    {
      name: "Starter",
      description: "For individual designers ",
      monthlyPrice: 19,
      annualPrice: 14,
      popular: false,
      cta: "Get Started Free",
      features: [
        "Up to 5 active web projects",
        "Community support & updates",
        "Standard component access",
        "1 GB storage assets",
      ],
    },
    {
      name: "Professional",
      description: "For growing teams ",
      monthlyPrice: 49,
      annualPrice: 38,
      popular: true,
      badge: "Most Popular",
      cta: "Start 14-Day Free Trial",
      features: [
        "Unlimited commercial projects",
        "Full access to all premium blocks",
        "Priority Discord & email support",
        "Figma source kit included",
        "Advanced theme builder tokens",
      ],
    },
    {
      name: "Enterprise",
      description: "For scale-ups ",
      monthlyPrice: 99,
      annualPrice: 79,
      popular: false,
      cta: "Talk to Sales",
      features: [
        "Everything in Professional",
        "Dedicated account manager",
        "Custom license agreements",
        "Private Slack channel",
        "99.9% uptime SLA guarantee",
      ],
    },
  ];

  return (
    <div className="w-full max-w-6xl px-1 py-8 sm:px-6">
      {/* Header */}
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="font-semibold text-3xl text-foreground tracking-tight sm:text-4xl">
          Predictable Plan
        </h2>
        <p className="mt-1 text-muted-foreground text-sm sm:text-base">
          Choose the right plan for you needs.
        </p>

        {/* Billing switcher */}
        <div className="mt-6 inline-flex items-center rounded-full border border-border bg-card text-card-foreground p-1">
          <Button
            type="button"
            size="sm"
            className="rounded-full"
            variant={billingCycle === "monthly" ? "default" : "ghost"}
            onClick={() => setBillingCycle("monthly")}>
            Monthly
          </Button>
          <Button
            type="button"
            size="sm"
            className="rounded-full"
            variant={billingCycle === "annually" ? "default" : "ghost"}
            onClick={() => setBillingCycle("annually")}>
            <span>Annual</span>
            <span
              className={cn(
                "rounded-full bg-secondary-foreground px-1.5 py-0.5 font-semibold text-[10px] text-secondary",
              )}>
              Save 20%
            </span>
          </Button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const price = billingCycle === "annually" ? plan.annualPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col justify-between rounded-3xl border bg-card text-card-foreground p-4 shadow-xs transition-all duration-300",
              )}>
              <div>
                <div
                  className={cn(
                    "rounded-3xl p-6 shadow shadow-foreground/20",
                    plan.popular
                      ? "bg-linear-to-r from-indigo-50 to-indigo-200"
                      : "bg-linear-to-b from-zinc-100 to-zinc-200/80 dark:from-zinc-700 dark:to-zinc-800",
                  )}>
                  <h3
                    className={cn(
                      "font-medium text-xl",
                      plan.popular ? "text-black" : "text-foreground",
                    )}>
                    {plan.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-0 text-xs leading-relaxed",
                      plan.popular ? "text-black" : "text-muted-foreground",
                    )}>
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span
                      className={cn(
                        "font-semibold text-4xl tracking-tight",
                        plan.popular ? "text-black" : "text-foreground",
                      )}>
                      ${price}
                    </span>
                    <span
                      className={cn(
                        "text-xs",
                        plan.popular ? "text-black" : "text-muted-foreground",
                      )}>
                      / month {billingCycle === "annually" && "billed yearly"}
                    </span>
                  </div>

                  <Button
                    size="lg"
                    variant={plan.popular ? "default" : "outline"}
                    className={cn(
                      "group mt-8 w-full rounded-full",
                      plan.popular &&
                        "bg-primary text-primary-foreground hover:bg-primary/90",
                    )}>
                    <span>{plan.cta}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Button>
                </div>

                <div className="mt-6 mb-10 space-y-3 pt-4">
                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 font-bold text-foreground text-xs">
                        <div className="flex size-4 shrink-0 items-center justify-center text-foreground">
                          <Check className="size-2.5 stroke-[2.5]" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
