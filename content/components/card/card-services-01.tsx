/**
 * @title "Services Cards Grid"
 * @description "Tactile services and technical expertise grid featuring rounded capsule header badges, action pill icons, and clean surface cards."
 */
"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Globe, Layout, Settings, Smartphone, Workflow } from "lucide-react";

const service =  {
    title: "UI/UX Implementation",
    description:
      "Translating Figma designs into responsive, accessible interfaces with Tailwind CSS, Framer Motion, and GSAP.",
    icon: Layout,
  }

export default function CardServices01() {
  return (
    <Card className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-border/50 bg-card/60 p-4 sm:p-6 max-w-md outline-4 outline-muted/60 dark:outline-muted/90">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/50 bg-secondary/50 p-2 px-4">
                  <h3 className="font-medium text-base text-foreground">{service.title}</h3>
                  <Button
                    size="icon"
                    variant="default"
                    aria-label={service.title}
                    className="size-9 shrink-0 cursor-default rounded-full bg-foreground text-background hover:bg-foreground">
                    <service.icon className="size-4" />
                  </Button>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
          
  );
}
