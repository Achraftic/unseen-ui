/**
 * @title "Prompt Template Matrix"
 * @description "Compact, reusable system prompt preset list with calibrated temperature control and one-click reset."
 */
"use client";

import * as React from "react";
import { Check, Code2, Lightbulb, PenTool, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PromptTemplate {
  id: string;
  name: string;
  description?: string;
  systemPrompt?: string;
  icon?: React.ComponentType<{ className?: string }>;
  temperature: number;
}

export const TEMPLATES: PromptTemplate[] = [
  {
    id: "coder",
    name: "Architect",
    description: "Structured TypeScript with clear patterns.",
    systemPrompt: "Respond with concise, strongly typed TypeScript and clear module boundaries.",
    icon: Code2,
    temperature: 0.2,
  },
  {
    id: "writer",
    name: "Copywriter",
    description: "Direct headlines and concise microcopy.",
    systemPrompt: "Write plain, specific product copy without filler or hype.",
    icon: PenTool,
    temperature: 0.7,
  },
  {
    id: "brainstormer",
    name: "Ideator",
    description: "Broad options, trade-offs, and angles.",
    systemPrompt: "List distinct approaches with clear pros, cons, and risks.",
    icon: Lightbulb,
    temperature: 0.9,
  },
];

export interface PromptTemplateMatrixProps {
  /** Custom preset list. Falls back to the built-in TEMPLATES presets. */
  templates?: PromptTemplate[];
  /** Controlled active preset id. */
  selectedId?: string;
  /** Uncontrolled initial preset id. */
  defaultSelectedId?: string;
  /** Called when a user selects a preset. */
  onSelectTemplate?: (template: PromptTemplate) => void;
  /** Controlled temperature value. */
  temperature?: number;
  /** Uncontrolled initial temperature value. */
  defaultTemperature?: number;
  /** Called when temperature changes or resets. */
  onTemperatureChange?: (temperature: number) => void;
  /** Toggle visibility of the temperature slider row. */
  showTemperature?: boolean;
  minTemperature?: number;
  maxTemperature?: number;
  step?: number;
  /** Optional heading label. */
  title?: string;
  /** Strips outer card padding/background for embedding in popovers or sidebars. */
  compact?: boolean;
  className?: string;
}

export function PromptTemplateMatrix({
  templates = TEMPLATES,
  selectedId: controlledSelectedId,
  defaultSelectedId,
  onSelectTemplate,
  temperature: controlledTemp,
  defaultTemperature,
  onTemperatureChange,
  showTemperature = true,
  minTemperature = 0,
  maxTemperature = 1,
  step = 0.05,
  title = "Preset",
  compact = false,
  className,
}: PromptTemplateMatrixProps) {
  const fallbackTemplate = templates[0];
  const [internalSelectedId, setInternalSelectedId] = React.useState(
    defaultSelectedId ?? fallbackTemplate?.id ?? "",
  );
  const selectedId = controlledSelectedId ?? internalSelectedId;
  const activeTemplate = templates.find((t) => t.id === selectedId) ?? fallbackTemplate;

  const [internalTemp, setInternalTemp] = React.useState(
    defaultTemperature ?? activeTemplate?.temperature ?? minTemperature,
  );
  const temp = controlledTemp ?? internalTemp;
  const sliderId = React.useId();

  const isTempModified =
    activeTemplate !== undefined && Math.abs(temp - activeTemplate.temperature) > 0.001;

  const handleSelect = (tmpl: PromptTemplate) => {
    if (controlledSelectedId === undefined) setInternalSelectedId(tmpl.id);
    if (controlledTemp === undefined) setInternalTemp(tmpl.temperature);
    onSelectTemplate?.(tmpl);
    onTemperatureChange?.(tmpl.temperature);
  };

  const handleTempChange = (nextTemp: number) => {
    const clamped = Math.min(maxTemperature, Math.max(minTemperature, nextTemp));
    if (controlledTemp === undefined) setInternalTemp(clamped);
    onTemperatureChange?.(clamped);
  };

  const handleReset = () => {
    if (!activeTemplate) return;
    handleTempChange(activeTemplate.temperature);
  };

  const span = Math.max(0.0001, maxTemperature - minTemperature);
  const progressPercent = Math.min(100, Math.max(0, ((temp - minTemperature) / span) * 100));

  return (
    <div
      className={cn(
        "w-full",
        compact ? "space-y-2" : "bg-card max-w-xs space-y-2 rounded-xl p-2.5 shadow-none",
        className,
      )}>
      {/* Header */}
      <div className="flex h-6 items-center justify-between px-2">
        <span className="text-muted-foreground text-xs font-medium">{title}</span>
        {showTemperature && isTempModified && (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleReset}
            className="text-muted-foreground hover:text-foreground h-8 gap-1 px-2 text-[11px] font-normal [@media(hover:hover)_and_(pointer:fine)]:h-5 [@media(hover:hover)_and_(pointer:fine)]:px-1.5">
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset
          </Button>
        )}
      </div>

      {/* Preset Rows */}
      <div role="radiogroup" aria-label={title} className="space-y-0.5">
        {templates.map((t) => {
          const Icon = t.icon;
          const isSelected = selectedId === t.id;

          return (
            <Button
              key={t.id}
              type="button"
              variant="ghost"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(t)}
              className={cn(
                "h-auto w-full items-center justify-between gap-2.5 rounded-lg px-2 py-2 text-left shadow-none transition-[color,background-color] duration-150",
                isSelected
                  ? "bg-muted text-foreground hover:bg-muted"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}>
              <div className="flex min-w-0 items-center gap-2.5">
                {Icon && (
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0 transition-colors duration-150",
                      isSelected ? "text-foreground" : "text-muted-foreground",
                    )}
                  />
                )}
                <div className="min-w-0">
                  <div className="text-foreground truncate text-xs leading-tight font-medium">
                    {t.name}
                  </div>
                  {t.description && (
                    <div className="text-muted-foreground truncate text-[11px] leading-snug font-normal">
                      {t.description}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="text-muted-foreground font-mono text-[11px] tabular-nums">
                  {t.temperature.toFixed(2)}
                </span>
                <span className="flex size-3.5 items-center justify-center" aria-hidden="true">
                  {isSelected && <Check className="text-foreground size-3.5" />}
                </span>
              </div>
            </Button>
          );
        })}
      </div>

      {/* Inline Temperature Control */}
      {showTemperature && (
        <div className="bg-muted/45 space-y-2 rounded-lg px-2.5 py-2.5">
          <div className="flex items-center justify-between">
            <label htmlFor={sliderId} className="text-muted-foreground text-[11px] font-medium">
              Temperature
            </label>
            <span className="text-foreground font-mono text-[11px] font-medium tabular-nums">
              {temp.toFixed(2)}
            </span>
          </div>

          <div className="relative flex h-7 items-center [@media(hover:hover)_and_(pointer:fine)]:h-4">
            <div className="bg-muted pointer-events-none h-1 w-full overflow-hidden rounded-full">
              <div
                className="bg-foreground h-full rounded-full transition-[width] duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <input
              id={sliderId}
              type="range"
              min={minTemperature}
              max={maxTemperature}
              step={step}
              value={temp}
              onChange={(e) => handleTempChange(Number.parseFloat(e.target.value))}
              aria-label="Temperature"
              className="focus-visible:ring-ring [&::-moz-range-thumb]:bg-foreground [&::-webkit-slider-thumb]:bg-foreground absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-full bg-transparent outline-none focus-visible:ring-1 [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [@media(hover:hover)_and_(pointer:fine)]:[&::-moz-range-thumb]:size-3 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [@media(hover:hover)_and_(pointer:fine)]:[&::-webkit-slider-thumb]:size-3"
            />
          </div>

          <div className="text-muted-foreground flex justify-between font-mono text-[11px] tabular-nums">
            <span>{minTemperature.toFixed(2)}</span>
            <span>{maxTemperature.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default PromptTemplateMatrix;
