/**
 * @title "Services Cards Grid"
 * @description "Tactile services and technical expertise grid featuring rounded capsule header badges, action pill icons, and clean surface cards."
 * @new
 */
"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layout } from "lucide-react";

const service = {
  title: "UI/UX Implementation",
  description:
    "Translating Figma designs into responsive, accessible interfaces with Tailwind CSS, Framer Motion, and GSAP.",
  icon: Layout,
};

export default function CardServices01() {
  return (
    <Card className="border-border/50 bg-card/60 outline-muted/60 dark:outline-muted/90 flex h-full w-full max-w-md flex-col justify-between gap-4 rounded-3xl border p-4 outline-4 sm:p-6">
      <div className="border-border/50 bg-secondary/50 flex items-center justify-between gap-3 rounded-2xl border p-2 px-4">
        <h3 className="text-foreground text-base font-medium">{service.title}</h3>
        <Button
          size="icon"
          variant="default"
          aria-label={service.title}
          className="bg-foreground text-background hover:bg-foreground size-9 shrink-0 cursor-default rounded-full">
          <service.icon className="size-4" />
        </Button>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
    </Card>
  );
}
