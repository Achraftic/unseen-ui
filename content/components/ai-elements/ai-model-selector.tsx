/**
 * @title "AI Model Selector"
 * @description "Tactile AI model switcher popover displaying provider badges, status checkmarks, and brand icons."
 * @new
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
  side?: React.ComponentProps<typeof PopoverContent>["side"];
  align?: React.ComponentProps<typeof PopoverContent>["align"];
  showEffort?: boolean;
  className?: string;
}

export function AiModelSelector({
  models = AI_MODELS,
  selectedModel: controlledSelectedModel,
  onSelectModel,
  effort: controlledEffort,
  onSelectEffort,
  side = "top",
  align = "end",
  showEffort = true,
  className,
}: AiModelSelectorProps) {
  const [internalModel, setInternalModel] = React.useState<AiModel>(models[1]);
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
          variant="ghost"
          size="sm"
          className={cn(
            "h-9 max-w-full min-w-0 gap-1.5 rounded-lg px-2.5 text-xs font-medium shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:h-8",
            isOpen
              ? "bg-accent-strong text-foreground dark:bg-foreground/25 dark:text-foreground dark:ring-foreground/25 dark:ring-1"
              : "bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 dark:ring-1",
            className,
          )}>
          <SelectedModelIcon size={14} className="shrink-0" />
          <span className="min-w-0 truncate font-medium">
            {currentModel.name}
            {showEffort && (
              <span className="text-muted-foreground ml-1.5 hidden text-xs font-normal sm:inline">
                {effort}
              </span>
            )}
          </span>
          <ChevronDown aria-hidden="true" className="text-muted-foreground size-3.5 shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align={align}
        side={side}
        collisionPadding={12}
        className="dark:border-foreground/15 w-64 max-w-[calc(100vw-2rem)] rounded-xl p-2 pb-1 shadow-none">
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
                  "h-auto w-full cursor-pointer justify-between rounded-lg px-2.5 py-2 text-left text-xs font-normal transition-colors duration-150",
                  isSelected
                    ? "bg-secondary text-foreground font-medium"
                    : "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary/70",
                )}>
                <div className="flex items-center gap-2.5">
                  <div className="bg-muted flex size-6 shrink-0 items-center justify-center rounded-md">
                    <ModelIcon size={14} />
                  </div>
                  <div>
                    <div className="text-foreground">{model.name}</div>
                    <div className="text-muted-foreground text-xs">{model.provider}</div>
                  </div>
                </div>
                {isSelected ? (
                  <Check aria-hidden="true" className="text-foreground size-3.5 shrink-0" />
                ) : (
                  <Badge
                    variant="secondary"
                    className="text-muted-foreground rounded-md px-1.5 py-0 text-[11px] font-normal">
                    {model.badge}
                  </Badge>
                )}
              </Button>
            );
          })}
        </div>
        <Separator className="my-2" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              className="[@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary mb-1 flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-xs font-medium shadow-none transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
              <span className="text-foreground flex-1 text-left">Effort</span>
              <span className="text-muted-foreground font-normal">{effort}</span>
              <ChevronRight aria-hidden="true" className="text-muted-foreground size-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            collisionPadding={12}
            className="w-48 max-w-[calc(100vw-2rem)] rounded-xl p-1 shadow-none">
            <DropdownMenuGroup>
              {EFFORT_LEVELS.map((level) => {
                const isSelected = effort === level.value;
                return (
                  <DropdownMenuItem
                    key={level.value}
                    onClick={() => setEffort(level.value)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs">
                    <div>
                      <div className="text-foreground font-medium">{level.label}</div>
                      <div className="text-muted-foreground text-[11px]">{level.description}</div>
                    </div>
                    {isSelected && (
                      <Check aria-hidden="true" className="text-foreground size-3.5 shrink-0" />
                    )}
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

export default AiModelSelector;
