/**
 * @title "Prompt Enhancer Bar"
 * @description "Action bar with one-click prompt engineering buttons to expand, simplify, specify persona, or format user prompts."
 */
"use client";

import * as React from "react";
import { ArrowRight, Wand2, SlidersHorizontal, Check, Minimize2, Maximize2, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PromptEnhancerBar() {
  const [prompt, setPrompt] = React.useState("Explain quantum computing in simple terms");
  const [isEnhanced, setIsEnhanced] = React.useState(false);

  const handleEnhance = (type: "detailed" | "concise" | "expert") => {
    setIsEnhanced(true);
    if (type === "detailed") {
      setPrompt(
        "Explain quantum computing step-by-step using an intuitive analogy (like a spinning coin), comparing classical bits to qubits, and highlighting 3 real-world use cases."
      );
    } else if (type === "concise") {
      setPrompt("Explain quantum computing and superposition in under 50 words for a non-technical audience.");
    } else {
      setPrompt(
        "Act as a quantum physicist. Provide a clear technical overview of quantum superposition, entanglement, and decoherence challenges in NISQ processors."
      );
    }
  };

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-4">
        {/* Label & status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wand2 className="size-4 text-foreground" />
            <span className="text-sm font-medium text-foreground">Prompt Enhancer</span>
          </div>
          {isEnhanced && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Check className="size-3 text-foreground" />
              Optimized
            </span>
          )}
        </div>

        {/* Text Area / Input Display */}
        <div className="relative rounded-2xl bg-muted/30 p-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            placeholder="Type your prompt here..."
          />
        </div>

        {/* Enhancement Action Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-muted-foreground">Quick enhance:</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEnhance("detailed")}
            className="h-8 gap-1.5 rounded-full text-xs"
          >
            <Maximize2 className="size-3" />
            <span>Add Detail</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEnhance("concise")}
            className="h-8 gap-1.5 rounded-full text-xs"
          >
            <Minimize2 className="size-3" />
            <span>Make Concise</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEnhance("expert")}
            className="h-8 gap-1.5 rounded-full text-xs"
          >
            <UserCheck className="size-3" />
            <span>Expert Persona</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
