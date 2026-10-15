/**
 * @title "Tiered SaaS Pricing Comparison"
 * @description "Interactive 3-tier pricing cards with billing interval toggle, popular spotlight glow, and feature checklists."
 */
"use client";

import * as React from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Essential tools for individuals and early prototypes",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "Up to 3 active projects",
      "Core UI component library",
      "Standard community support",
      "Weekly analytics snapshot",
    ],
    ctaText: "Start Free",
  },
  {
    id: "pro",
    name: "Pro Team",
    tagline: "High-velocity stack for scaling product teams",
    monthlyPrice: 39,
    annualPrice: 29,
    popular: true,
    features: [
      "Unlimited component registry access",
      "Full template source code",
      "Priority Discord & email support",
      "Advanced team permissions",
      "Commercial license included",
    ],
    ctaText: "Upgrade to Pro",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Dedicated infrastructure and custom integrations",
    monthlyPrice: 99,
    annualPrice: 79,
    features: [
      "Custom component design review",
      "Dedicated Slack bridge channel",
      "99.9% uptime SLA guarantee",
      "Custom billing and invoicing",
      "Tailored security audits",
    ],
    ctaText: "Contact Enterprise",
  },
];

export default function Pricing02() {
  const [billingCycle, setBillingCycle] = React.useState<"monthly" | "annual">("annual");

  return (
    <div className="w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="mb-10 text-center">
        <h2 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
          Predictable Plans for Any Stage
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground text-sm leading-relaxed sm:text-base">
          Choose the right plan to accelerate your pipeline. Switch or cancel anytime with zero
          hidden fees.
        </p>

        {/* Billing Switcher */}
        <div className="mt-6 inline-flex max-w-full items-center overflow-x-auto rounded-xl border border-border bg-muted/50 p-1 text-xs">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setBillingCycle("monthly")}
            className={cn(
              "h-7 shrink-0 rounded-lg px-3 font-medium transition-all",
              billingCycle === "monthly"
                ? "bg-card text-card-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground",
            )}>
            Monthly billing
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setBillingCycle("annual")}
            className={cn(
              "h-7 shrink-0 gap-1.5 rounded-lg px-3 font-medium transition-all",
              billingCycle === "annual"
                ? "bg-card text-card-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground",
            )}>
            <span>Annual billing</span>
            <span className="rounded-md border border-[#0055FF]/30 bg-[#0055FF]/10 px-1.5 py-0.2 text-[#0055FF] text-[10px] dark:text-[#38bdf8]">
              -25%
            </span>
          </Button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANS.map((plan) => {
          const price = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card p-5 text-card-foreground shadow-xs transition-all duration-300 sm:p-6",
                plan.popular
                  ? "border-[#0055FF]/50 shadow-[#0055FF]/5 shadow-md ring-1 ring-[#0055FF]/30"
                  : "border-border hover:border-foreground/20",
              )}>
              {/* Popular Glow Backdrop */}
              {plan.popular && (
                <div className="pointer-events-none absolute -top-12 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-[#0055FF]/15 blur-3xl" />
              )}
              {plan.popular && (
                <div className="pointer-events-none absolute -bottom-12 left-1/2 h-20 w-64 -translate-x-1/2 rounded-full bg-[#0055FF]/15 blur-3xl" />
              )}

              <div>
                {/* Plan Header */}
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground text-lg tracking-tight">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="rounded-full border border-[#0055FF]/30 bg-[#0055FF]/10 px-2.5 py-0.5 font-medium text-[#0055FF] text-xs dark:text-[#38bdf8]">
                      Most Popular
                    </span>
                  )}
                </div>

                <p className="mt-2 min-h-0 text-muted-foreground text-xs leading-relaxed md:min-h-10">
                  {plan.tagline}
                </p>

                {/* Price Display */}
                <div className="mt-4 flex items-baseline gap-1 pb-2">
                  <span className="font-semibold text-4xl text-foreground tracking-tight">
                    ${price}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {price === 0
                      ? "forever"
                      : billingCycle === "annual"
                        ? "/month, billed yearly"
                        : "/month"}
                  </span>
                </div>

                {/* Feature Checklist */}
                <div className="mt-6 space-y-2.5">
                  <span className="font-medium text-foreground text-xs">Included features:</span>
                  <ul className="space-y-2 text-xs">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-muted-foreground">
                        <div className="mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Check className="size-2.5 stroke-[2.5]" />
                        </div>
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-2">
                {plan.popular ? (
                  <Button className="inset-shadow-[#e9e8e5] inset-shadow-xs h-9 w-full gap-2 rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="size-3.5" />
                  </Button>
                ) : (
                  <Button variant="outline" className="h-9 w-full rounded-lg font-medium text-xs">
                    {plan.ctaText}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
