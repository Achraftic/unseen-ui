/**
 * @title "Feature Cards Grid"
 * @description "4-column responsive feature grid with icons, gradient borders, and modern card styling."
 */
"use client";

import { CreditCard, ShoppingCart, Receipt, Settings } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Features01() {
  const features = [
    {
      icon: CreditCard,
      title: "Smart Payments",
      desc: "Accept cards, wallets, and QR codes seamlessly with lightning-fast checkout.",
    },
    {
      icon: ShoppingCart,
      title: "Inventory Sync",
      desc: "Automatically track sales, stock levels, and supply alerts in real time.",
    },
    {
      icon: Receipt,
      title: "Digital Receipts",
      desc: "Generate and send branded receipts via SMS or email instantly after payment.",
    },
    {
      icon: Settings,
      title: "Customizable Flow",
      desc: "Personalize your layout, shortcuts, and themes effortlessly to fit your brand.",
    },
  ];

  return (
    <section className="w-full py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="font-medium text-primary text-xs uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="mt-2 font-medium text-3xl text-foreground tracking-tight sm:text-4xl">
            Everything You Need To Scale
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground text-sm">
            Architected for speed, modularity, and high-conversion user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border/80 bg-gradient-to-br from-card to-muted/40 p-1 transition-all duration-300 hover:border-foreground/30">
              <Card className="h-full border-0 bg-transparent shadow-none">
                <CardHeader className="p-4 sm:p-5">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <f.icon className="size-6" />
                  </div>
                  <CardTitle className="font-medium text-foreground text-xl">{f.title}</CardTitle>
                  <CardDescription className="mt-2 text-muted-foreground text-xs leading-relaxed">
                    {f.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
