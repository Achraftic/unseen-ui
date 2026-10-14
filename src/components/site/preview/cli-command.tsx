"use client";

import * as React from "react";
import { Check, Copy, SquareTerminal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  PACKAGE_MANAGERS,
  getBlockInstallCommand,
  getPackageDepsCommand,
  usePackageManager,
  type PackageManager,
} from "@/hooks/use-package-manager";
import { PackageManagerIcon } from "./package-manager-icons";

export interface CliCommandProps {
  readonly name?: string;
  readonly command?: string;
  readonly packages?: readonly string[];
  readonly className?: string;
}

export function CliCommand({ name, command, packages, className = "" }: CliCommandProps) {
  const [copied, setCopied] = React.useState(false);
  const [packageManager, setPackageManager] = usePackageManager();

  const activeCommand = React.useMemo(() => {
    if (command) return command;
    if (packages && packages.length > 0) {
      return getPackageDepsCommand(packageManager, [...packages]);
    }
    if (name) {
      return getBlockInstallCommand(packageManager, name);
    }
    return "";
  }, [command, packages, name, packageManager]);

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
    let newCommand = command;
    if (!newCommand && packages && packages.length > 0) {
      newCommand = getPackageDepsCommand(pm, [...packages]);
    } else if (!newCommand && name) {
      newCommand = getBlockInstallCommand(pm, name);
    }
    if (newCommand) {
      await copyCommandText(newCommand, pm);
    }
  };

 
    return (
      <div
        className={cn(
          "inline-flex items-center rounded-md border border-border bg-muted p-0.5 transition-colors",
          className,
        )}>
        {/* Segmented Package Manager Switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger className="focus:ring-1!" asChild>
            <Button
              variant="ghost"
              className="h-7 gap-1.5 rounded-sm border-none bg-background px-2 font-semibold text-[11px] text-foreground shadow-sm transition-colors hover:bg-background">
              <PackageManagerIcon pm={packageManager} className="size-3" />
              <span>{packageManager}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-[120px]">
            <DropdownMenuGroup>
              {PACKAGE_MANAGERS.map((pm) => (
                <DropdownMenuItem
                  key={pm}
                  onClick={() => handleSelectPm(pm)}
                  className="flex cursor-pointer items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <PackageManagerIcon pm={pm} className="size-3.5 text-muted-foreground" />
                    <span>{pm}</span>
                  </div>
                  {pm === packageManager && <Check className="size-3 text-foreground" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-1 h-3.5 w-px bg-border/70" aria-hidden="true" />

        {/* Command Text */}
        <div
          onClick={onCopy}
          className="flex w-full cursor-pointer items-center gap-1.5 overflow-hidden px-1.5 font-mono text-xs hover:text-foreground"
          title={`Copy ${packageManager} command: ${activeCommand}`}>
          <span className="select-none text-muted-foreground/50">$</span>
          <span className="max-w-[60px] select-all text-nowrap text-foreground sm:max-w-[260px] md:max-w-[320px]">
            {activeCommand}
          </span>
        </div>

        <div className="mx-1 h-3.5 w-px bg-border/70" aria-hidden="true" />

        {/* Copy Button */}
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onCopy}
          className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
          title={`Copy ${packageManager} command: ${activeCommand}`}>
          {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          <span className="sr-only">Copy command</span>
        </Button>
      </div>
    );
  


}
