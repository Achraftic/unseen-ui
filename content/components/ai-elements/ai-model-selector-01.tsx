/**
 * @title "AI Model Selector"
 * @description "Tactile AI model switcher popover displaying provider badges, status checkmarks, and brand icons."
 */
"use client";

import * as React from "react";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { Claude, DeepSeek, Gemini, OpenAI } from "@lobehub/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
export interface AiModel {
  id: string;
  name: string;
  provider: string;
  badge: string;
  icon: React.ComponentType<{ size?: string | number; className?: string }>;
}

export const AI_MODELS: AiModel[] = [
  {
    id: "claude-3-5",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    badge: "Smartest",
    icon: Claude.Color,
  },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", badge: "Fast", icon: OpenAI },
  {
    id: "gemini-1-5",
    name: "Gemini 1.5 Pro",
    provider: "Google",
    badge: "1M Context",
    icon: Gemini.Color,
  },
  {
    id: "deepseek-v3",
    name: "DeepSeek V3",
    provider: "DeepSeek",
    badge: "Open Weights",
    icon: DeepSeek.Color,
  },
];

export interface EffortLevel {
  value: string;
  label: string;
  description: string;
}

export const EFFORT_LEVELS: EffortLevel[] = [
  { value: "Low", label: "Low", description: "Fastest response, minimal reasoning" },
  { value: "Medium", label: "Medium", description: "Balanced speed and depth" },
  { value: "High", label: "High", description: "Thorough multi-step reasoning" },
  { value: "Max", label: "Max", description: "Deepest search and analysis" },
];

export interface AiModelSelectorProps {
  models?: AiModel[];
  selectedModel?: AiModel;
  onSelectModel?: (model: AiModel) => void;
  effort?: string;
  onSelectEffort?: (effort: string) => void;
  className?: string;
}

export function AiModelSelector({
  models = AI_MODELS,
  selectedModel: controlledSelectedModel,
  onSelectModel,
  effort: controlledEffort,
  onSelectEffort,
  className,
}: AiModelSelectorProps) {
  const [internalModel, setInternalModel] = React.useState<AiModel>(models[0]);
  const [internalEffort, setInternalEffort] = React.useState<string>("Medium");
  const [isOpen, setIsOpen] = React.useState(false);

  const effort = controlledEffort ?? internalEffort;
  const setEffort = (newEffort: string) => {
    if (!controlledEffort) {
      setInternalEffort(newEffort);
    }
    onSelectEffort?.(newEffort);
  };

  const currentModel = controlledSelectedModel ?? internalModel;
  const SelectedModelIcon = currentModel.icon;

  const handleSelect = (model: AiModel) => {
    if (!controlledSelectedModel) {
      setInternalModel(model);
    }
    onSelectModel?.(model);
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={cn(
            "h-8 gap-1.5 border-border/60 bg-background px-2.5 font-normal text-xs shadow-2xs hover:bg-muted/40",
            className,
          )}>
          <SelectedModelIcon size={14} />
          <span className="font-medium text-foreground">
            {currentModel.name}
            <span className="ml-1 text-muted-foreground/70 text-xs">{effort}</span>
          </span>
          <ChevronDown className="size-3 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        side="top"
        className="w-64 max-w-[calc(100vw-2rem)] p-2 pb-0 shadow-lg">
        <div className="space-y-1">
          {models.map((model) => {
            const isSelected = currentModel.id === model.id;
            const ModelIcon = model.icon;
            return (
              <Button
                type="button"
                variant="ghost"
                key={model.id}
                onClick={() => handleSelect(model)}
                className={cn(
                  "h-auto w-full cursor-pointer justify-between rounded-md px-2.5 py-2 text-left font-normal text-xs transition-colors",
                  isSelected ? "bg-muted font-medium text-foreground" : "hover:bg-muted/50",
                )}>
                <div className="flex items-center gap-2.5">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted/60">
                    <ModelIcon size={14} />
                  </div>
                  <div>
                    <div className="text-foreground">{model.name}</div>
                    <div className="text-[10px] text-muted-foreground">{model.provider}</div>
                  </div>
                </div>
                {isSelected ? (
                  <Check className="size-3.5 text-primary" />
                ) : (
                  <Badge
                    variant="outline"
                    className="rounded-md border-border/60 py-0 text-[10px] text-muted-foreground">
                    {model.badge}
                  </Badge>
                )}
              </Button>
            );
          })}
        </div>
        <Separator />
        <DropdownMenu onOpenChange={(open) => setIsOpen(open)}>
          <DropdownMenuTrigger asChild>
            <div className="my-2 flex cursor-pointer items-center justify-between gap-2 rounded-sm p-2 transition-colors ease-in-out hover:bg-muted">
              <h4 className="flex-1 font-medium text-foreground text-xs tracking-wider">Effort</h4>
              <p className="text-muted-foreground text-xs">{effort}</p>
              <ChevronRight className="size-3.5 text-muted-foreground" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start" className="w-48 p-1 shadow-lg">
            <DropdownMenuGroup>
              {EFFORT_LEVELS.map((level) => {
                const isSelected = effort === level.value;
                return (
                  <DropdownMenuItem
                    key={level.value}
                    onClick={() => setEffort(level.value)}
                    className="flex cursor-pointer items-center justify-between rounded-sm px-2 py-2 text-xs">
                    <div>
                      <div className="font-medium text-foreground">{level.label}</div>
                      <div className="text-[10px] text-muted-foreground">{level.description}</div>
                    </div>
                    {isSelected && <Check className="size-3.5 text-primary" />}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </PopoverContent>
    </Popover>
  );
}

export default function AiModelSelector01() {
  return (
    <div className="flex w-full items-center justify-center p-3 sm:p-6">
      <AiModelSelector />
    </div>
  );
}
