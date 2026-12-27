/**
 * @title "Hardware & POS Equipment Packages"
 * @description "Modern 2-tier equipment package pricing cards with tactile checklists, hardware diagrams, and glowing beam CTA."
 * @new
 */
"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PACKAGES = [
  {
    title: "Starter Terminal Pack",
    badge: "Popular for Retail",
    price: "199",
    period: "one-time hardware",
    description:
      "Compact, reliable all-in-one terminal solution engineered for boutiques and cafes.",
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
    <section className="w-full max-w-5xl px-1 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl">
          Hardware & Equipment Packages
        </h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
          Complete, certified point-of-sale setups tailored for any counter layout.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {PACKAGES.map((pkg, idx) => (
          <div
            key={idx}
            className={`group bg-card text-card-foreground relative flex flex-col justify-between rounded-3xl border p-7 shadow-xs transition-all duration-300 sm:p-9 ${
              pkg.isPopular
                ? "border-[#8347E9]/60 ring-4 ring-[#8347E9]/10 hover:border-[#8347E9]"
                : "border-border/80"
            }`}>
            <div>
              {/* Card Header & Badge */}
              <div className="flex items-center justify-end">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-wider uppercase ${
                    pkg.isPopular
                      ? "bg-[#8347E9]/15 text-[#8347E9]"
                      : "bg-muted text-muted-foreground"
                  }`}>
                  {pkg.badge}
                </span>
              </div>

              {/* Title & Pricing */}
              <h3 className="text-foreground mt-5 text-xl font-medium">{pkg.title}</h3>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed sm:text-sm">
                {pkg.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-foreground text-4xl font-semibold tracking-tight sm:text-5xl">
                  ${pkg.price}
                </span>
                <span className="text-muted-foreground text-xs">/ {pkg.period}</span>
              </div>

              {/* Feature Checklist */}
              <div className="mt-6 space-y-3 pt-2">
                <p className="text-foreground text-xs font-medium tracking-wider uppercase">
                  What's included:
                </p>
                <ul className="space-y-2.5">
                  {pkg.features.map((feat, i) => (
                    <li
                      key={i}
                      className="text-foreground/90 flex items-center gap-2.5 text-xs sm:text-sm">
                      <span className="bg-foreground text-background flex size-4.5 shrink-0 items-center justify-center rounded-full">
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
                className={`relative h-11 w-full overflow-hidden rounded-full text-sm font-medium transition-all duration-300 active:translate-y-px ${
                  pkg.isPopular
                    ? "border-0 bg-[#8347E9] text-white shadow-xl ring-2 inset-shadow-sm shadow-[#8347E9]/40 ring-[#8347E9] inset-shadow-white/40 hover:bg-[#7335DB]"
                    : "inset-shadow-foreground/5 border-border/80 bg-secondary text-secondary-foreground hover:bg-secondary/80 border inset-shadow-sm"
                }`}>
                {pkg.isPopular && (
                  <span className="pointer-events-none absolute bottom-0 h-2 w-full rotate-6 bg-white blur-sm" />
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
