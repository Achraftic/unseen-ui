/**
 * @title "DotMates Avatar Collection"
 * @description "An expressive collection of 10 vector avatar characters with interactive expressions and color customizer."
 */
"use client";

import * as React from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import {
  DOTMATES_METADATA,
  Pip,
  Bea,
  Juno,
  Kai,
  Lio,
  Moss,
  Nova,
  Otto,
  Rex,
  Zuri,
} from "@/components/dotmates";
import type { EyeKind, MouthKind } from "@/components/dotmates";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const EYE_OPTIONS: { id: EyeKind; label: string }[] = [
  { id: "dot", label: "Dot" },
  { id: "wide", label: "Wide" },
  { id: "happy", label: "Happy" },
  { id: "sleepy", label: "Sleepy" },
  { id: "wink", label: "Wink" },
];

const MOUTH_OPTIONS: { id: MouthKind; label: string }[] = [
  { id: "smile", label: "Smile" },
  { id: "flat", label: "Flat" },
  { id: "o", label: "Surprise" },
  { id: "smirk", label: "Smirk" },
  { id: "grin", label: "Grin" },
];

const COLOR_PRESETS = [
  "#FF7F6B", // Coral
  "#B488F5", // Lavender
  "#6AA6FF", // Sky
  "#3FC1C9", // Teal
  "#8C9EFF", // Indigo
  "#6FCB8A", // Mint
  "#FF8FC2", // Pink
  "#FFC93C", // Amber
  "#FF9F43", // Tangerine
  "#B7D94C", // Lime
];

const AVATAR_MAP = {
  pip: Pip,
  bea: Bea,
  juno: Juno,
  kai: Kai,
  lio: Lio,
  moss: Moss,
  nova: Nova,
  otto: Otto,
  rex: Rex,
  zuri: Zuri,
};

export function DotmatesCollection() {
  const [selectedId, setSelectedId] = React.useState<string>("pip");
  const selectedMeta = React.useMemo(
    () => DOTMATES_METADATA.find((m) => m.id === selectedId) ?? DOTMATES_METADATA[0],
    [selectedId]
  );

  const [activeColor, setActiveColor] = React.useState<string>(selectedMeta.defaultColor);
  const [activeSize, setActiveSize] = React.useState<number>(112);
  const [activeEyes, setActiveEyes] = React.useState<EyeKind>(
    (selectedMeta.defaultEyes as EyeKind) ?? "dot"
  );
  const [activeMouth, setActiveMouth] = React.useState<MouthKind>(
    (selectedMeta.defaultMouth as MouthKind) ?? "smile"
  );
  const [copiedType, setCopiedType] = React.useState<string | null>(null);

  // Sync color & expressions when avatar changes
  React.useEffect(() => {
    setActiveColor(selectedMeta.defaultColor);
    setActiveEyes((selectedMeta.defaultEyes as EyeKind) ?? "dot");
    setActiveMouth((selectedMeta.defaultMouth as MouthKind) ?? "smile");
  }, [selectedMeta]);

  const ActiveComponent = AVATAR_MAP[selectedId as keyof typeof AVATAR_MAP] ?? Pip;

  const handleCopyJsx = () => {
    const componentName = selectedMeta.name;
    const isDefaultColor = activeColor === selectedMeta.defaultColor;
    const colorProp = isDefaultColor ? "" : ` color="${activeColor}"`;
    const jsxCode = `<${componentName} size={${activeSize}}${colorProp} face={{ eyes: "${activeEyes}", mouth: "${activeMouth}" }} />`;
    navigator.clipboard.writeText(jsxCode);
    setCopiedType("jsx");
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleReset = () => {
    setActiveColor(selectedMeta.defaultColor);
    setActiveEyes((selectedMeta.defaultEyes as EyeKind) ?? "dot");
    setActiveMouth((selectedMeta.defaultMouth as MouthKind) ?? "smile");
    setActiveSize(112);
  };

  return (
    <div className="w-full space-y-8 p-6 sm:p-10">
      {/* Interactive Studio Card */}
      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-card p-6 shadow-none md:p-10 lg:grid-cols-12">
        {/* Left: Live Avatar Canvas */}
        <div className="flex flex-col items-center justify-center gap-6 lg:col-span-5">
          <div className="relative flex min-h-[220px] w-full items-center justify-center rounded-2xl bg-muted/40 p-8 sm:min-h-[260px]">
            <div className="transition-transform duration-300 hover:scale-105">
              <ActiveComponent
                size={activeSize}
                color={activeColor}
                face={{ eyes: activeEyes, mouth: activeMouth }}
              />
            </div>
          </div>

          <div className="flex w-full items-center justify-between px-1">
            <div className="space-y-0.5">
              <h3 className="font-medium text-foreground text-lg">{selectedMeta.name}</h3>
              <p className="text-muted-foreground text-xs">
                {selectedMeta.shapeName} · {selectedMeta.personality}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyJsx}
              className="gap-1.5 text-xs shadow-none"
            >
              {copiedType === "jsx" ? (
                <>
                  <Check className="size-3.5 text-success" />
                  <span>Copied JSX</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy JSX</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Right: Studio Customizer Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground text-sm">Character Studio</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="h-8 gap-1.5 text-muted-foreground text-xs hover:text-foreground"
            >
              <RefreshCw className="size-3" />
              <span>Reset</span>
            </Button>
          </div>

          {/* Color Palettes */}
          <div className="flex flex-col gap-2">
            <label className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Body Color
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {COLOR_PRESETS.map((color) => {
                const isSelected = activeColor.toLowerCase() === color.toLowerCase();
                return (
                  <Button
                    key={color}
                    variant="ghost"
                    size="icon"
                    onClick={() => setActiveColor(color)}
                    style={{ backgroundColor: color }}
                    className={cn(
                      "size-7 rounded-full p-0 transition-transform active:scale-95",
                      isSelected
                        ? "ring-2 ring-foreground ring-offset-2 ring-offset-card"
                        : "opacity-80 hover:opacity-100"
                    )}
                    aria-label={`Select color ${color}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Eyes Expressions */}
          <div className="flex flex-col gap-2">
            <label className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Eye Expression
            </label>
            <div className="flex flex-wrap gap-1.5">
              {EYE_OPTIONS.map((eye) => (
                <Button
                  key={eye.id}
                  variant={activeEyes === eye.id ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setActiveEyes(eye.id)}
                  className="h-7 text-xs shadow-none"
                >
                  {eye.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Mouth Expressions */}
          <div className="flex flex-col gap-2">
            <label className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Mouth Expression
            </label>
            <div className="flex flex-wrap gap-1.5">
              {MOUTH_OPTIONS.map((mouth) => (
                <Button
                  key={mouth.id}
                  variant={activeMouth === mouth.id ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setActiveMouth(mouth.id)}
                  className="h-7 text-xs shadow-none"
                >
                  {mouth.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Size Scaling */}
          <div className="flex flex-col gap-2">
            <label className="font-medium text-muted-foreground text-xs uppercase tracking-wider">
              Scale Preview ({activeSize}px)
            </label>
            <div className="flex items-center gap-2">
              {[48, 64, 96, 112, 128].map((s) => (
                <Button
                  key={s}
                  variant={activeSize === s ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setActiveSize(s)}
                  className="h-7 text-xs shadow-none"
                >
                  {s}px
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Characters Roster Row */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground text-sm">All Characters (10)</span>
          <span className="text-muted-foreground text-xs">Click to customize</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {DOTMATES_METADATA.map((meta) => {
            const Comp = AVATAR_MAP[meta.id as keyof typeof AVATAR_MAP];
            const isSelected = selectedId === meta.id;

            return (
              <div
                key={meta.id}
                onClick={() => setSelectedId(meta.id)}
                className={cn(
                  "group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl bg-card p-4 transition-all duration-200 shadow-none hover:bg-muted/50",
                  isSelected ? "ring-2 ring-foreground" : ""
                )}
              >
                <div className="transition-transform duration-200 group-hover:scale-110">
                  <Comp size={54} />
                </div>
                <div className="text-center">
                  <span className="font-medium text-foreground text-xs">{meta.name}</span>
                  <p className="text-[10px] text-muted-foreground">{meta.shapeName}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DotmatesCollection;
