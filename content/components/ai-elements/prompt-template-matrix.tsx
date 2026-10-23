/**
 * @title "Prompt Template Matrix"
 * @description "Curated role preset matrix with temperature tuning slider and quick-switch system prompts."
 */
"use client";

import * as React from "react";
import { Code2, PenTool, Lightbulb, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Template {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  temperature: number;
}

const TEMPLATES: Template[] = [
  {
    id: "coder",
    name: "Senior Architect",
    icon: Code2,
    description:
      "Generates clean TypeScript code adhering to best practices and performance standards.",
    temperature: 0.2,
  },
  {
    id: "writer",
    name: "Product Copywriter",
    icon: PenTool,
    description: "Crafts engaging headlines and UX microcopy with high clarity and zero fluff.",
    temperature: 0.7,
  },
  {
    id: "brainstormer",
    name: "Strategy Ideator",
    icon: Lightbulb,
    description:
      "Explores divergent possibilities, risk analysis, and alternative solution angles.",
    temperature: 0.9,
  },
];

export default function PromptTemplateMatrix() {
  const [selectedId, setSelectedId] = React.useState("coder");
  const activeTemplate = TEMPLATES.find((t) => t.id === selectedId) || TEMPLATES[0];
  const [temp, setTemp] = React.useState(activeTemplate.temperature);

  const handleSelect = (tmpl: Template) => {
    setSelectedId(tmpl.id);
    setTemp(tmpl.temperature);
  };

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-foreground text-sm">Agent Persona & Parameters</h3>
            <p className="text-muted-foreground text-xs">
              Select a persona template to automatically configure behavior
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            Temp {temp}
          </Badge>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {TEMPLATES.map((t) => {
            const Icon = t.icon;
            const isSelected = selectedId === t.id;
            return (
              <div
                key={t.id}
                onClick={() => handleSelect(t)}
                className={cn(
                  "cursor-pointer rounded-2xl p-4 transition-all",
                  isSelected
                    ? "bg-muted text-foreground ring-1 ring-ring"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70",
                )}>
                <div className="flex items-center justify-between pb-2">
                  <Icon
                    className={cn(
                      "size-4",
                      isSelected ? "text-foreground" : "text-muted-foreground",
                    )}
                  />
                  {isSelected && <Check className="size-3.5 text-foreground" />}
                </div>
                <h4 className="font-medium text-foreground text-xs">{t.name}</h4>
                <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground leading-normal">
                  {t.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Temperature Fine Tuning */}
        <div className="space-y-2 rounded-2xl bg-muted/30 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Creativity / Temperature</span>
            <span className="text-muted-foreground">{temp}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={temp}
            onChange={(e) => setTemp(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-foreground"
          />
          <div className="flex justify-between pt-1 text-[10px] text-muted-foreground">
            <span>Precise (0.0)</span>
            <span>Balanced (0.5)</span>
            <span>Creative (1.0)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
