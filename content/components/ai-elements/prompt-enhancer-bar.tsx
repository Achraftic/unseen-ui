/**
 * @title "Prompt Enhancer Bar"
 * @description "Action bar with one-click prompt engineering buttons to expand, simplify, specify persona, or format user prompts."
 */
"use client";

import * as React from "react";
import { Wand2, Check, Minimize2, Maximize2, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PromptEnhancerBarProps {
  prompt?: string;
  onEnhance?: (newPrompt: string) => void;
  renderTextarea?: boolean;
  className?: string;
}

export function enhancePromptText(
  current: string,
  type: "detailed" | "concise" | "expert",
): string {
  const base = current.trim() || "Explain quantum computing in simple terms";
  if (type === "detailed") {
    return `${base}. Please provide a comprehensive step-by-step breakdown with intuitive real-world analogies, edge cases, and 3 concrete production examples.`;
  }
  if (type === "concise") {
    return `${base}. Provide a concise executive summary in under 50 words with crisp bullet points.`;
  }
  return `Act as a senior principal architect. For "${base}", provide rigorous technical analysis, trade-offs, architectural design considerations, and type-safe implementation guidance.`;
}

export default function PromptEnhancerBar({
  prompt: controlledPrompt,
  onEnhance,
  renderTextarea = true,
  className = "",
}: PromptEnhancerBarProps) {
  const [internalPrompt, setInternalPrompt] = React.useState(
    "Explain quantum computing in simple terms",
  );
  const [isEnhanced, setIsEnhanced] = React.useState(false);

  const prompt = controlledPrompt ?? internalPrompt;
  const setPrompt = (val: string) => {
    if (controlledPrompt === undefined) setInternalPrompt(val);
  };

  const handleEnhance = (type: "detailed" | "concise" | "expert") => {
    setIsEnhanced(true);
    const newText = enhancePromptText(prompt, type);
    setPrompt(newText);
    onEnhance?.(newText);
  };

  const pills = (
    <div className="flex flex-wrap items-center gap-1.5 pt-1">
      <span className="text-muted-foreground text-xs">Quick enhance:</span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleEnhance("detailed")}
        className="border-border/60 bg-background hover:bg-muted/50 h-9 gap-1.5 rounded-full px-3 text-xs font-normal transition-transform active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:h-7 [@media(hover:hover)_and_(pointer:fine)]:px-2.5">
        <Maximize2 className="size-3" />
        <span>Add Detail</span>
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleEnhance("concise")}
        className="border-border/60 bg-background hover:bg-muted/50 h-9 gap-1.5 rounded-full px-3 text-xs font-normal transition-transform active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:h-7 [@media(hover:hover)_and_(pointer:fine)]:px-2.5">
        <Minimize2 className="size-3" />
        <span>Make Concise</span>
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleEnhance("expert")}
        className="border-border/60 bg-background hover:bg-muted/50 h-9 gap-1.5 rounded-full px-3 text-xs font-normal transition-transform active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:h-7 [@media(hover:hover)_and_(pointer:fine)]:px-2.5">
        <UserCheck className="size-3" />
        <span>Expert Persona</span>
      </Button>
    </div>
  );

  if (!renderTextarea) {
    return <div className={className}>{pills}</div>;
  }

  return (
    <div className={`w-full max-w-xl p-2 sm:p-4 ${className}`}>
      <div className="space-y-4">
        {/* Label & status */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wand2 className="text-foreground size-4" />
            <span className="text-foreground text-sm font-medium">Prompt Enhancer</span>
          </div>
          {isEnhanced && (
            <span className="text-muted-foreground flex items-center gap-1 text-xs">
              <Check className="text-foreground size-3" />
              Optimized
            </span>
          )}
        </div>

        {/* Text Area / Input Display */}
        <div className="bg-muted/30 relative rounded-2xl p-4">
          <textarea
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              onEnhance?.(e.target.value);
            }}
            rows={3}
            className="text-foreground placeholder:text-muted-foreground w-full resize-none bg-transparent text-sm outline-none focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:outline-none"
            placeholder="Type your prompt here..."
          />
        </div>

        {/* Enhancement Action Pills */}
        {pills}
      </div>
    </div>
  );
}
