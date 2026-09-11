/**
 * @title "Interactive Chat Thread"
 * @description "AI prompt chat layout with suggestion cards, model switcher controls, and prompt textarea."
 */
"use client";

import {
  ArchiveIcon,
  ArrowRight,
  AudioLinesIcon,
  Code,
  Database,
  Sparkles,
  ZapIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = [
  {
    icon: <Sparkles className="size-4" strokeWidth={1.3} />,
    text: "Generate a UI layout from a description",
  },
  {
    icon: <Code className="size-4" strokeWidth={1.3} />,
    text: "Export clean React components",
  },
  {
    icon: <Database className="size-4" strokeWidth={1.3} />,
    text: "Add a backend model with one click",
  },
];

export default function PromptInput01() {
  return (
    <div className="relative w-full max-w-2xl bg-background">
      <div className="flex flex-col gap-4">
        <div className="flex items-end rounded-3xl border border-border bg-card/60 p-4 sm:p-6">
          <h2 className="font-medium text-foreground text-xl sm:text-2xl">
            Turn your <span className="text-primary">ideas</span> into{" "}
            <span className="text-primary">interfaces</span>
          </h2>
        </div>

        <div className="rounded-3xl border border-border bg-muted/40 p-4">
          <textarea
            className="min-h-24 w-full resize-none border-0 bg-transparent p-2 text-foreground text-sm outline-none placeholder:text-muted-foreground focus:ring-0"
            placeholder="Type here your prompt..."
          />

          <div className="flex flex-wrap items-center justify-between gap-2 border-border/50 border-t pt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Button size="sm" variant="outline" className="h-8 rounded-lg font-medium text-xs">
                Design Style
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 gap-1 rounded-lg font-medium text-xs">
                <ArchiveIcon className="size-3.5" />
                <span>Ideas</span>
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="outline"
                className="h-8 gap-1 rounded-lg font-medium text-xs">
                <ZapIcon className="size-3.5" />
                <span>Framer AI</span>
              </Button>
              <Button size="sm" className="size-8 rounded-full p-0">
                <AudioLinesIcon className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card/60 p-4">
          <div className="flex flex-col gap-1.5">
            {suggestions.map(({ icon, text }) => (
              <div
                key={text}
                className="group flex cursor-pointer items-center gap-3 rounded-xl p-3 text-muted-foreground text-xs transition-colors hover:bg-muted/80 hover:text-foreground">
                {icon}
                <span className="flex-1 font-medium">{text}</span>
                <ArrowRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
