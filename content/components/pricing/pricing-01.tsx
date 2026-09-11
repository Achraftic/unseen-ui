/**
 * @title "Subscription Pricing Cards"
 * @description "Three-tier pricing table with highlighted popular plan, feature checklists, and action buttons."
 */
"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const TIERS = [
  {
    name: "Starter",
    price: "$0",
    period: "forever free",
    description: "Essential components for individual builders and side projects.",
    features: [
      "Access to 20+ core components",
      "Tailwind CSS v4 compatibility",
      "Single-domain usage",
      "Community forum support",
    ],
    highlighted: false,
    cta: "Start for Free",
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "Advanced blocks and templates for fast-moving startups and teams.",
    features: [
      "All Starter components & blocks",
      "Full access to landing page templates",
      "Shadcn CLI registry distribution",
      "Unlimited commercial projects",
      "Priority Discord support",
    ],
    highlighted: true,
    badge: "Most Popular",
    cta: "Upgrade to Pro",
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "Custom design system tokens and dedicated engineering assistance.",
    features: [
      "Everything in Pro tier",
      "Custom brand color token generation",
      "Figma design asset source files",
      "Dedicated Slack channel",
      "Custom component requests",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export default function Pricing01() {
  return (
    <section className="w-full py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="font-medium text-primary text-xs uppercase tracking-wider">
            Plans & Pricing
          </span>
          <h2 className="mt-2 font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground text-sm">
            No hidden fees. Scale your application seamlessly from prototype to production.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                tier.highlighted
                  ? "border-primary bg-card ring-1 ring-primary"
                  : "border-border bg-card/60 hover:border-border/80"
              }`}>
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="px-3 py-1 font-medium">{tier.badge}</Badge>
                </div>
              )}

              <div>
                <h3 className="font-medium text-foreground text-xl">{tier.name}</h3>
                <p className="mt-2 text-muted-foreground text-xs leading-relaxed">
                  {tier.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-medium text-4xl text-foreground tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground text-xs">/{tier.period}</span>
                </div>

                <div className="mt-8 space-y-3 border-border border-t pt-6">
                  <span className="font-medium text-foreground text-xs uppercase tracking-wider">
                    Included Features:
                  </span>
                  <ul className="space-y-2.5">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-muted-foreground text-xs">
                        <Check className="size-4 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  variant={tier.highlighted ? "default" : "outline"}
                  className="w-full rounded-xl">
                  {tier.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
