/**
 * @title "AI Prompt Assistant"
 * @description "AI interface with prompt textarea, context action buttons, and quick suggestion chips."
 */
"use client";

import * as React from "react";
import {
  ArchiveIcon,
  ArrowRight,
  Code,
  Database,
  LayoutTemplateIcon,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = [
  {
    icon: <Sparkles className="size-4" strokeWidth={1.5} />,
    text: "Generate a UI layout from a description",
  },
  {
    icon: <Code className="size-4" strokeWidth={1.5} />,
    text: "Export clean React components",
  },
  {
    icon: <Database className="size-4" strokeWidth={1.5} />,
    text: "Add a backend schema with one click",
  },
];

export default function Chat01() {
  const [prompt, setPrompt] = React.useState("");

  return (
    <div className="relative w-full max-w-3xl rounded-3xl border border-border bg-card p-6">
      <div className="mb-6 flex flex-col gap-2">
        <h2 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
          Turn your ideas into interfaces
        </h2>
        <p className="text-muted-foreground text-sm">
          Describe the interface or section you want to build.
        </p>
      </div>

      <div className="rounded-2xl border border-border/60 bg-muted/40 p-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          className="w-full resize-none bg-transparent p-2 text-foreground placeholder:text-muted-foreground focus:outline-none"
          placeholder="Describe your design or ask a question..."
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-border/40 border-t pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Button size="sm" variant="outline" className="gap-1.5 text-xs">
              <ArchiveIcon className="size-3.5" />
              <span>Reference</span>
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5 text-xs">
              <LayoutTemplateIcon className="size-3.5" />
              <span>Design Style</span>
            </Button>
          </div>

          <Button size="sm" className="gap-1.5">
            <span>Generate</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <span className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
          Suggested Prompts
        </span>
        <div className="grid gap-2 sm:grid-cols-3">
          {suggestions.map((item, idx) => (
            <Button
              key={idx}
              type="button"
              variant="outline"
              onClick={() => setPrompt(item.text)}
              className="flex h-auto items-start justify-start gap-2.5 rounded-xl border-border/50 bg-card p-3 text-left font-normal hover:border-primary/50 hover:bg-accent">
              <span className="mt-0.5 shrink-0 text-primary">{item.icon}</span>
              <span className="text-foreground text-xs leading-snug">{item.text}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
