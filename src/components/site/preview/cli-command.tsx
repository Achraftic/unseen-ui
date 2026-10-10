"use client";

import * as React from "react";
import { Check, Copy, SquareTerminal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PACKAGE_MANAGERS,
  getBlockInstallCommand,
  usePackageManager,
  type PackageManager,
} from "@/hooks/use-package-manager";

export interface CliCommandProps {
  readonly name: string;
  readonly command?: string;
  readonly variant?: "button" | "box";
  readonly className?: string;
}

export function CliCommand({ name, command, variant = "button", className = "" }: CliCommandProps) {
  const [copied, setCopied] = React.useState(false);
  const [packageManager, setPackageManager] = usePackageManager();

  const activeCommand = command || getBlockInstallCommand(packageManager, name);

  const copyCommandText = async (text: string, pmName?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success(
        pmName ? `Copied ${pmName} command to clipboard` : "Copied CLI command to clipboard",
      );
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy CLI command:", err);
      toast.error("Failed to copy command to clipboard");
    }
  };

  const onCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await copyCommandText(activeCommand, packageManager);
  };

  const handleSelectPm = async (pm: PackageManager) => {
    setPackageManager(pm);
    const newCommand = command || getBlockInstallCommand(pm, name);
    await copyCommandText(newCommand, pm);
  };

  if (variant === "button") {
    return (
      <div
        className={cn(
          "inline-flex items-center rounded-md border border-border bg-muted p-0.5 transition-colors",
          className,
        )}>
        {/* Segmented Package Manager Switcher */}
        <div className="flex items-center" role="tablist" aria-label="Package Manager selection">
          {PACKAGE_MANAGERS.map((pm) => {
            const isSelected = packageManager === pm;
            return (
              <Button
                key={pm}
                variant="ghost"
                size="sm"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectPm(pm)}
                className={cn(
                  "h-7 rounded-sm px-2 font-medium text-[11px] transition-colors",
                  isSelected
                    ? "bg-background hover:bg-background font-medium text-foreground shadow-sm border-none"
                    : "text-muted-foreground hover:bg-transparent hover:text-foreground",
                )}
                title={`Select ${pm} and copy command`}>
                {pm}
              </Button>
            );
          })}
        </div>

        <div className="mx-1 h-3.5 w-px bg-border/70" aria-hidden="true" />

        {/* Command Text */}
        <div
          onClick={onCopy}
          className="flex cursor-pointer w-full items-center gap-1.5 px-1.5 font-mono text-xs hover:text-foreground"
          title={`Copy ${packageManager} command: ${activeCommand}`}>
          <span className="select-none text-muted-foreground/50">$</span>
          <span className="max-w-[40px] truncate select-all text-foreground sm:max-w-[260px] md:max-w-[320px]">
            {activeCommand}
          </span>
        </div>

        <div className="mx-1 h-3.5 w-px bg-border/70" aria-hidden="true" />

        {/* Copy Button */}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onCopy}
          className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
          title={`Copy ${packageManager} command: ${activeCommand}`}>
          {copied ? (
            <Check className="size-3.5 text-success" />
          ) : (
            <Copy className="size-3.5" />
          )}
          <span className="sr-only">Copy command</span>
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full max-w-xl rounded-xl  bg-muted p-2 shadow-2xs transition-colors",
        className,
      )}>
      {/* Top bar with terminal label and minimalist package manager switcher */}
      <div className="flex items-center justify-between gap-2 px-1 pb-1">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <SquareTerminal className="size-3.5 text-foreground/70" />
          <span className="font-medium text-[11px] text-foreground/80 tracking-tight">
            shadcn CLI
          </span>
        </div>

        {/* Minimalist Segmented Tabs */}
        <div
          className="inline-flex items-center rounded-md border border-border/70 bg-muted/40 p-0.5"
          role="tablist"
          aria-label="Package Manager">
          {PACKAGE_MANAGERS.map((pm) => {
            const isActive = packageManager === pm;
            return (
              <Button
                key={pm}
                variant="ghost"
                size="sm"
                role="tab"
                aria-selected={isActive}
                onClick={() => setPackageManager(pm)}
                className={cn(
                  "h-5 rounded-sm px-2 text-[11px] transition-colors",
                  isActive
                    ? "bg-background font-medium text-foreground shadow-2xs"
                    : "text-muted-foreground hover:bg-transparent hover:text-foreground",
                )}>
                {pm}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Terminal Command Output */}
      <div className="mt-1.5 flex items-center justify-between gap-3 px-1 py-1 text-xs">
        <div className="flex min-w-0 items-center gap-2 overflow-hidden">
          <span className="select-none text-muted-foreground/50">$</span>
          <span className="select-all truncate text-foreground">{activeCommand}</span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onCopy}
          className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
          title={`Copy ${packageManager} command`}>
          {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          <span className="sr-only">Copy command</span>
        </Button>
      </div>
    </div>
  );
}
