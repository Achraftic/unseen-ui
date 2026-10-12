/**
 * @title "Lio DotMate Avatar"
 * @description "Lio: a squircle vector avatar (Steady Guardian) with expressive styling."
 */
"use client";

import * as React from "react";
import { Lio } from "@/components/dotmates/Lio";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";

export function DotmateLioDemo() {
  const [size, setSize] = React.useState<number>(96);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`<Lio size={${size}} />`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 sm:p-12">
      <div className="group relative flex size-40 items-center justify-center rounded-3xl bg-card shadow-none transition-transform duration-300 hover:scale-105">
        <Lio size={size} className="transition-transform duration-300" />
      </div>

      <div className="flex flex-col items-center gap-3 text-center">
        <div className="space-y-0.5">
          <h3 className="font-medium text-foreground text-sm">Lio</h3>
          <p className="text-muted-foreground text-xs">Squircle · Steady Guardian</p>
        </div>

        <div className="flex items-center gap-2">
          {[48, 64, 96, 120].map((s) => (
            <Button
              key={s}
              variant={size === s ? "default" : "secondary"}
              size="sm"
              onClick={() => setSize(s)}
              className="h-7 px-2.5 text-xs shadow-none"
            >
              {s}px
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="h-7 gap-1 px-2.5 text-xs shadow-none"
          >
            {copied ? <Check className="size-3 text-success" /> : <Copy className="size-3" />}
            <span>{copied ? "Copied" : "JSX"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DotmateLioDemo;
