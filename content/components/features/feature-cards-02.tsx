/**
 * @title "Gradient Border Feature Cards"
 * @description "Modern 4-column feature grid with glowing gradient hairline borders, tactile icon badges, and subtle depth."
 */
"use client";

import { CreditCard, ShoppingCart, Receipt, Settings } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function FeatureCards02() {
  const features = [
    {
      icon: CreditCard,
      title: "Smart Payments",
      desc: "Accept cards, contactless wallets, and instant QR codes with lightning-fast checkout.",
    },
    {
      icon: ShoppingCart,
      title: "Inventory Sync",
      desc: "Automatically track multi-location sales, live ingredient stock, and auto-reorder supplies.",
    },
    {
      icon: Receipt,
      title: "Digital Receipts",
      desc: "Send branded receipts via SMS, WhatsApp, or email immediately upon payment completion.",
    },
    {
      icon: Settings,
      title: "Customizable Interface",
      desc: "Personalize your counter layout, quick-access keyboard shortcuts, and staff roles effortlessly.",
    },
  ];

  return (
    <div className="w-full max-w-6xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="group relative h-full rounded-3xl bg-gradient-to-r from-[#8347E9]/10 via-[#8347E9]/35 to-transparent p-0.5 transition-all duration-300 hover:from-[#8347E9]/25 hover:via-[#8347E9]/50">
            <Card className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card via-card to-muted/40 p-6 shadow-xs transition-shadow duration-300 group-hover:shadow-md">
              <CardHeader className="p-0">
                <div className="inset-shadow-muted-foreground/10 inset-shadow-sm mb-5 flex size-12 items-center justify-center rounded-2xl border border-border/40 bg-secondary/80 shadow-xs backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
                  <feature.icon className="size-6 text-[#8347E9]" />
                </div>
                <CardTitle className="font-medium text-foreground text-xl tracking-tight">
                  {feature.title}
                </CardTitle>
                <CardDescription className="pt-2 text-muted-foreground text-sm leading-relaxed">
                  {feature.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
