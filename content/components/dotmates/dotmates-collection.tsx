/**
 * @title "DotMates Avatar Collection"
 * @description "An expressive collection of 10 vector avatar characters with interactive expressions and color customizer."
 */
"use client";

import * as React from "react";
import { Check, Copy, Pause, Play, RefreshCw } from "lucide-react";
import { DOTMATES_METADATA, AVATAR_MAP, Pip } from "@/components/dotmates";
import type { EyeKind, MouthKind } from "@/components/dotmates";
import { Button } from "@/components/ui/button";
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
  "#FF7F6B", // Coral (Pip)
  "#B488F5", // Lavender (Bea)
  "#6AA6FF", // Sky (Juno)
  "#3FC1C9", // Teal (Kai)
  "#8C9EFF", // Indigo (Lio)
  "#6FCB8A", // Mint (Moss)
  "#FF8FC2", // Pink (Nova)
  "#FFC93C", // Amber (Otto)
  "#FF9F43", // Tangerine (Rex)
  "#B7D94C", // Lime (Zuri)
  "#7DD3FC", // Sky Blue (Nimbus)
  "#84CC16", // Pistachio (Bo)
  "#06B6D4", // Cyan (Dew)
  "#4F46E5", // Royal (Aegis)
  "#FACC15", // Gold (Stella)
  "#8B5CF6", // Violet (Octo)
  "#FB923C", // Peach (Mochi)
];

export function DotmatesCollection() {
  const [selectedId, setSelectedId] = React.useState<string>("pip");
  const selectedMeta = React.useMemo(
    () => DOTMATES_METADATA.find((m) => m.id === selectedId) ?? DOTMATES_METADATA[0],
    [selectedId],
  );

  const [activeColor, setActiveColor] = React.useState<string>(selectedMeta.defaultColor);
  const [activeSize, setActiveSize] = React.useState<number>(112);
  const [activeEyes, setActiveEyes] = React.useState<EyeKind>(
    (selectedMeta.defaultEyes as EyeKind) ?? "dot",
  );
  const [activeMouth, setActiveMouth] = React.useState<MouthKind>(
    (selectedMeta.defaultMouth as MouthKind) ?? "smile",
  );
  const [isAnimated, setIsAnimated] = React.useState<boolean>(true);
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
    const animProp = isAnimated ? " animated" : "";
    const jsxCode = `<${componentName} size={${activeSize}}${colorProp} face={{ eyes: "${activeEyes}", mouth: "${activeMouth}" }}${animProp} />`;
    navigator.clipboard.writeText(jsxCode);
    setCopiedType("jsx");
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleReset = () => {
    setActiveColor(selectedMeta.defaultColor);
    setActiveEyes((selectedMeta.defaultEyes as EyeKind) ?? "dot");
    setActiveMouth((selectedMeta.defaultMouth as MouthKind) ?? "smile");
    setActiveSize(112);
    setIsAnimated(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 items-center gap-10 rounded-3xl bg-card p-6 shadow-none sm:p-8 md:p-12 lg:grid-cols-12 lg:gap-12 xl:gap-14">
        {/* Left: Live Avatar Canvas */}
        <div className="flex flex-col items-center justify-center gap-6 sm:gap-7 lg:col-span-4">
          <div className="relative flex min-h-[240px] w-full items-center justify-center rounded-2xl bg-muted/40 p-8 sm:min-h-[280px]">
            <div className="transition-transform duration-300 hover:scale-105">
              <ActiveComponent
                size={activeSize}
                color={activeColor}
                face={{ eyes: activeEyes, mouth: activeMouth }}
                animated={isAnimated}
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
              className="gap-1.5 text-xs shadow-none">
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
        <div className="space-y-7 sm:space-y-8 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="font-medium text-foreground text-sm">Character Studio</span>
              <Button
                variant={isAnimated ? "secondary" : "outline"}
                size="xs"
                onClick={() => setIsAnimated((v) => !v)}
                className="h-6 gap-1 px-2 text-[11px] shadow-none">
                {isAnimated ? (
                  <>
                    <Pause className="size-3 text-foreground" />
                    <span>Blink & Idle ON</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 text-muted-foreground" />
                    <span>Blink & Idle OFF</span>
                  </>
                )}
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleReset}
              className="h-8 gap-1.5 text-muted-foreground text-xs hover:text-foreground">
              <RefreshCw className="size-3" />
            </Button>
          </div>

          {/* Color Palettes */}
          <div className="flex flex-col gap-2.5">
            <label className="font-medium text-muted-foreground text-xs tracking-wider">
              Body Color
            </label>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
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
                        : "opacity-80 hover:opacity-100",
                    )}
                    aria-label={`Select color ${color}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Side-by-side split (preserving original positioning) */}
          <div className="flex gap-8 max-sm:flex-wrap lg:gap-10">
            <div className="flex-wrap gap-5 gap-y-7 max-sm:flex max-sm:basis-full sm:space-y-7">
              {/* Eyes Expressions */}
              <div className="flex flex-col gap-2.5">
                <label className="font-medium text-muted-foreground text-xs tracking-wider">
                  Eye Expression
                </label>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {EYE_OPTIONS.map((eye) => (
                    <Button
                      key={eye.id}
                      variant={activeEyes === eye.id ? "default" : "secondary"}
                      size="xs"
                      onClick={() => setActiveEyes(eye.id)}>
                      {eye.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Mouth Expressions */}
              <div className="flex flex-col gap-2.5">
                <label className="font-medium text-muted-foreground text-xs tracking-wider">
                  Mouth Expression
                </label>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {MOUTH_OPTIONS.map((mouth) => (
                    <Button
                      key={mouth.id}
                      variant={activeMouth === mouth.id ? "default" : "secondary"}
                      size="xs"
                      onClick={() => setActiveMouth(mouth.id)}>
                      {mouth.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Size Scaling */}
              <div className="flex flex-col gap-2.5">
                <label className="font-medium text-muted-foreground text-xs tracking-wider">
                  Scale Preview ({activeSize}px)
                </label>
                <div className="flex items-center gap-2">
                  {[48, 64, 96, 112, 128].map((s) => (
                    <Button
                      key={s}
                      variant={activeSize === s ? "default" : "secondary"}
                      size="xs"
                      onClick={() => setActiveSize(s)}>
                      {s}px
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Characters on the right */}
            <div className="flex flex-1 flex-col gap-2.5">
              <label className="font-medium text-muted-foreground text-xs tracking-wider">
                Characters
              </label>

              <div className="flex flex-wrap gap-2 sm:gap-2.5 max-sm:justify-between">
                {DOTMATES_METADATA.map((meta, idx) => {
                  const Comp = AVATAR_MAP[meta.id as keyof typeof AVATAR_MAP];
                  const isSelected = selectedId === meta.id;

                  return (
                    <div
                      key={meta.id}
                      onClick={() => setSelectedId(meta.id)}
                      className={cn(
                        "group flex w-13 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl bg-muted/20 px-1 py-1.5 shadow-none transition-all duration-200 hover:bg-muted/50",
                        isSelected
                          ? "bg-muted/60 ring-2 ring-foreground/80"
                          : "opacity-80 hover:opacity-100",
                      )}>
                      <div className="transition-transform duration-200 group-hover:scale-110">
                        {Comp ? <Comp size={30} animated={isAnimated} /> : null}
                      </div>
                      <div className="text-center">
                        <span className="font-medium text-foreground text-[11px] leading-tight">
                          {meta.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DotmatesCollection;
