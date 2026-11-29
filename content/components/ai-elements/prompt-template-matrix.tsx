/**
 * @title "Prompt Template Matrix"
 * @description "Curated role preset matrix with temperature tuning slider and quick-switch system prompts."
 */
"use client";

import * as React from "react";
import { Code2, PenTool, Lightbulb, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface PromptTemplate {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  temperature: number;
}

export const TEMPLATES: PromptTemplate[] = [
  {
    id: "coder",
    name: "Architect",
    icon: Code2,
    description: "Generates clean TypeScript with best practices.",
    temperature: 0.2,
  },
  {
    id: "writer",
    name: "Copywriter",
    icon: PenTool,
    description: "Crafts clear headlines and UX microcopy.",
    temperature: 0.7,
  },
  {
    id: "brainstormer",
    name: "Ideator",
    icon: Lightbulb,
    description: "Explores options, risks, and solutions.",
    temperature: 0.9,
  },
];

export interface PromptTemplateMatrixProps {
  selectedId?: string;
  onSelectTemplate?: (template: PromptTemplate) => void;
  temperature?: number;
  onTemperatureChange?: (temperature: number) => void;
  compact?: boolean;
  className?: string;
}

export default function PromptTemplateMatrix({
  selectedId: controlledSelectedId,
  onSelectTemplate,
  temperature: controlledTemp,
  onTemperatureChange,
  compact = false,
  className = "",
}: PromptTemplateMatrixProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState("coder");
  const selectedId = controlledSelectedId ?? internalSelectedId;
  const activeTemplate = TEMPLATES.find((t) => t.id === selectedId) || TEMPLATES[0];

  const [internalTemp, setInternalTemp] = React.useState(activeTemplate.temperature);
  const temp = controlledTemp ?? internalTemp;

  const handleSelect = (tmpl: PromptTemplate) => {
    if (controlledSelectedId === undefined) setInternalSelectedId(tmpl.id);
    if (controlledTemp === undefined) setInternalTemp(tmpl.temperature);
    onSelectTemplate?.(tmpl);
    onTemperatureChange?.(tmpl.temperature);
  };

  const handleTempChange = (newTemp: number) => {
    if (controlledTemp === undefined) setInternalTemp(newTemp);
    onTemperatureChange?.(newTemp);
  };

  return (
    <div className={compact ? className : `w-full max-w-xl p-2 sm:p-4 ${className}`}>
      <div className={compact ? "space-y-4" : "space-y-6"}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-foreground text-sm font-medium">Persona & Parameters</h3>
            <p className="text-muted-foreground text-xs">Select a persona to tune behavior</p>
          </div>
          <Badge variant="secondary" className="text-xs">
            Temp {temp}
          </Badge>
        </div>

        {/* Template Grid */}
        <div
          className={cn(
            "grid gap-2.5",
            compact ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-3",
          )}>
          {TEMPLATES.map((t) => {
            const Icon = t.icon;
            const isSelected = selectedId === t.id;
            return (
              <div
                key={t.id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelect(t)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(t);
                  }
                }}
                className={cn(
                  "focus-visible:ring-ring cursor-pointer rounded-2xl p-3.5 transition-all outline-none focus-visible:ring-1",
                  isSelected
                    ? "bg-muted text-foreground ring-ring ring-1"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70",
                )}>
                <div className="flex items-center justify-between pb-2">
                  <Icon
                    className={cn(
                      "size-4",
                      isSelected ? "text-foreground" : "text-muted-foreground",
                    )}
                  />
                  {isSelected && <Check className="text-foreground size-3.5" />}
                </div>
                <h4 className="text-foreground text-xs font-medium">{t.name}</h4>
                <p className="text-muted-foreground mt-1 line-clamp-2 text-[11px] leading-normal">
                  {t.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Temperature Fine Tuning */}
        <div className="bg-muted/30 space-y-2 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-foreground font-medium">Creativity / Temperature</span>
            <span className="text-muted-foreground">{temp}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={temp}
            onChange={(e) => handleTempChange(parseFloat(e.target.value))}
            className="accent-foreground w-full cursor-pointer"
          />
          <div className="text-muted-foreground flex justify-between pt-1 text-[10px]">
            <span>Precise (0.0)</span>
            <span>Balanced (0.5)</span>
            <span>Creative (1.0)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
