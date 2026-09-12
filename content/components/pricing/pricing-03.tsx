/**
 * @title "Hardware & POS Equipment Packages"
 * @description "Modern 2-tier equipment package pricing cards with tactile checklists, hardware diagrams, and glowing beam CTA."
 */
"use client";

import { Check, Terminal, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const PACKAGES = [
  {
    title: "Starter Terminal Pack",
    badge: "Popular for Retail",
    price: "199",
    period: "one-time hardware",
    description:
      "Compact, reliable all-in-one terminal solution engineered for boutiques and cafes.",
    icon: Terminal,
    features: [
      "10.5-inch HD touch screen display",
      "Integrated contactless NFC & chip reader",
      "High-speed thermal receipt printer",
      "Cloud sync with 24/7 basic support",
      "Plug-and-play instant zero-config setup",
    ],
    cta: "Order Starter Pack",
    isPopular: false,
  },
  {
    title: "Pro Dual-Screen Station",
    badge: "High-Volume Ready",
    price: "499",
    period: "one-time hardware",
    description:
      "Enterprise grade dual-screen POS system built for busy restaurants and busy storefronts.",
    icon: Cpu,
    features: [
      "15.6-inch staff screen + customer display",
      "Barcode laser scanner & cash drawer port",
      "Offline transactions queue & auto-reconnect",
      "Dedicated priority hardware SLA support",
      "Custom kitchen display system integration",
    ],
    cta: "Order Pro Station",
    isPopular: true,
  },
];

export default function Pricing03() {
  return (
    <section className="w-full max-w-5xl px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
          Hardware & Equipment Packages
        </h2>
        <p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-base">
          Complete, certified point-of-sale setups tailored for any counter layout.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {PACKAGES.map((pkg, idx) => (
          <div
            key={idx}
            className={`group relative flex flex-col justify-between rounded-3xl border bg-card p-7 shadow-xs transition-all duration-300 sm:p-9 ${
              pkg.isPopular
                ? "border-[#8347E9]/60 ring-4 ring-[#8347E9]/10 hover:border-[#8347E9]"
                : "border-border/80 hover:border-foreground/30 hover:bg-muted/20"
            }`}>
            <div>
              {/* Card Header & Badge */}
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-2xl border border-border/50 bg-muted/60 text-[#8347E9]">
                  <pkg.icon className="size-5" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 font-medium text-[11px] uppercase tracking-wider ${
                    pkg.isPopular
                      ? "bg-[#8347E9]/15 text-[#8347E9]"
                      : "bg-muted text-muted-foreground"
                  }`}>
                  {pkg.badge}
                </span>
              </div>

              {/* Title & Pricing */}
              <h3 className="mt-5 font-medium text-foreground text-xl">{pkg.title}</h3>
              <p className="mt-1.5 text-muted-foreground text-xs leading-relaxed sm:text-sm">
                {pkg.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-semibold text-4xl text-foreground tracking-tight sm:text-5xl">
                  ${pkg.price}
                </span>
                <span className="text-muted-foreground text-xs">/ {pkg.period}</span>
              </div>

              {/* Feature Checklist */}
              <div className="mt-8 space-y-3 border-border/60 border-t pt-6">
                <p className="font-medium text-foreground text-xs uppercase tracking-wider">
                  What's included:
                </p>
                <ul className="space-y-2.5">
                  {pkg.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2.5 text-foreground/90 text-xs sm:text-sm">
                      <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                        <Check className="size-3 stroke-[2.5]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8 pt-4">
              <Button
                className={`relative h-11 w-full overflow-hidden rounded-full font-medium text-sm transition-all duration-300 active:translate-y-px ${
                  pkg.isPopular
                    ? "inset-shadow-sm inset-shadow-white/40 border-0 bg-[#8347E9] text-white shadow-[#8347E9]/40 shadow-xl ring-2 ring-[#8347E9] hover:bg-[#7335DB]"
                    : "inset-shadow-foreground/5 inset-shadow-sm border border-border/80 bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}>
                {pkg.isPopular && (
                  <span className="pointer-events-none absolute bottom-0 h-2 w-full rotate-6 bg-white/80 blur-xs" />
                )}

                <span>{pkg.cta}</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
