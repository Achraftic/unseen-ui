"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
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
  readonly classNameCmdText?: string;
}

export function CliCommand({
  name,
  command,
  packages,
  className = "",
  classNameCmdText,
}: CliCommandProps) {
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
        "bg-accent inset-control-shadow inline-flex items-center rounded-md p-0.5 transition-colors",
        className,
      )}>
      {/* Segmented Package Manager Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:ring-1!" asChild>
          <Button
            variant="toolbar"
            aria-label={`Select package manager, currently ${packageManager}`}
            className="hover:bg-background h-8 gap-1.5 rounded-sm border-none px-2 text-xs font-semibold transition-colors">
            <PackageManagerIcon pm={packageManager} className="size-3" aria-hidden="true" />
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
                  <PackageManagerIcon
                    pm={pm}
                    className="text-muted-foreground size-3.5"
                    aria-hidden="true"
                  />
                  <span>{pm}</span>
                </div>
                {pm === packageManager && (
                  <Check className="text-foreground size-3" aria-hidden="true" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="bg-border/70 ml-1 h-3.5 w-px" aria-hidden="true" />

      {/* Command Text Button */}
      <button
        type="button"
        onClick={onCopy}
        aria-label={`Copy ${packageManager} command: ${activeCommand}`}
        className="hover:text-foreground focus-visible:ring-ring flex w-full cursor-pointer items-center gap-1.5 overflow-hidden rounded-xs border-0 bg-transparent px-1.5 text-left font-mono text-xs outline-none focus-visible:ring-1"
        title={`Copy ${packageManager} command: ${activeCommand}`}>
        <span className="text-muted-foreground/50 select-none" aria-hidden="true">
          $
        </span>
        <span
          className={cn(
            "text-foreground max-w-[60px] text-nowrap select-all sm:max-w-[260px] md:max-w-[320px]",
            classNameCmdText,
          )}>
          {activeCommand}
        </span>
      </button>

      <div className="bg-border/70 mx-1 h-3.5 w-px" aria-hidden="true" />

      {/* Copy Button */}
      <Button
        variant="ghost"
        size="icon-xs"
        onClick={onCopy}
        aria-label={`Copy ${packageManager} command to clipboard`}
        className="text-muted-foreground hover:text-foreground size-7 shrink-0"
        title={`Copy ${packageManager} command: ${activeCommand}`}>
        {copied ? (
          <Check className="text-success size-3.5" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        <span className="sr-only">Copy command</span>
      </Button>
    </div>
  );
}
