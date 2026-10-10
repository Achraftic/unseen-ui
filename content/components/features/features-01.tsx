/**
 * @title "Feature Cards Grid"
 * @description "4-column responsive feature grid with icons, relaxed airy spacing, and borderless card surfaces."
 */
"use client";

import { CreditCard, ShoppingCart, Receipt, Settings } from "lucide-react";

export default function Features01() {
  const features = [
    {
      icon: CreditCard,
      title: "Smart Payments",
      desc: "Accept cards, digital wallets, and QR codes seamlessly with lightning-fast checkout.",
    },
    {
      icon: ShoppingCart,
      title: "Inventory Sync",
      desc: "Automatically track sales, stock levels, and supply alerts in real time across channels.",
    },
    {
      icon: Receipt,
      title: "Digital Receipts",
      desc: "Generate and send branded receipts via SMS or email instantly after transaction completion.",
    },
    {
      icon: Settings,
      title: "Customizable Flow",
      desc: "Personalize your layout, shortcuts, and themes effortlessly to match your brand identity.",
    },
  ];

  return (
    <section className="w-full py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="mt-3 font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
            Everything You Need To Scale
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground text-sm sm:text-base">
            Architected for speed, modularity, and high-conversion user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col justify-between rounded-3xl bg-card p-8 shadow-none transition-transform duration-200 ease-out ">
              <div>
                <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-muted/40 text-foreground">
                  <f.icon className="size-6" />
                </div>
                <h3 className="font-medium text-foreground text-xl tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
