"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PACKAGE_MANAGERS,
  getPackageDepsCommand,
  getRegistryDepsCommand,
  usePackageManager,
} from "@/hooks/use-package-manager";
import { PackageManagerIcon } from "./package-manager-icons";

export interface BlockDependenciesProps {
  readonly dependencies: readonly string[];
  readonly registryDependencies: readonly string[];
  readonly className?: string;
}

export function BlockDependencies({
  dependencies,
  registryDependencies,
  className = "",
}: BlockDependenciesProps) {
  const [packageManager, setPackageManager] = usePackageManager();
  const [copiedRegistry, setCopiedRegistry] = React.useState(false);
  const [copiedPackages, setCopiedPackages] = React.useState(false);

  const registryCommand = getRegistryDepsCommand(packageManager, [...registryDependencies]);
  const packagesCommand = getPackageDepsCommand(packageManager, [...dependencies]);

  const copyText = async (text: string, type: "registry" | "packages") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "registry") {
        setCopiedRegistry(true);
        setTimeout(() => setCopiedRegistry(false), 2000);
      } else {
        setCopiedPackages(true);
        setTimeout(() => setCopiedPackages(false), 2000);
      }
      toast.success(`Copied ${packageManager} install command`);
    } catch (err) {
      console.error("Failed to copy command:", err);
      toast.error("Failed to copy command to clipboard");
    }
  };

  const hasAnyDeps = registryDependencies.length > 0 || dependencies.length > 0;

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-medium text-foreground text-sm tracking-tight">
          Dependencies & Components
        </h3>

        {/* Minimalist Package Manager Switcher */}
        {hasAnyDeps && (
          <div
            className="inline-flex items-center rounded-md border border-border/70 bg-muted/40 p-0.5"
            role="tablist"
            aria-label="Package Manager Selector">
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
                    "h-5 gap-1.5 rounded-sm px-2 font-mono text-[11px] transition-colors",
                    isActive
                      ? "bg-background font-medium text-foreground shadow-2xs"
                      : "text-muted-foreground hover:bg-transparent hover:text-foreground",
                  )}>
                  <PackageManagerIcon
                    pm={pm}
                    className={cn(
                      "size-3",
                      isActive ? "text-foreground" : "text-muted-foreground/80",
                    )}
                  />
                  <span>{pm}</span>
                </Button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Registry Dependencies */}
        <div className="space-y-3 rounded-xl border border-border bg-card/60 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <h4 className="font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
              Registry Primitives
            </h4>
            <span className="font-mono text-[10px] text-muted-foreground/70">shadcn</span>
          </div>

          {registryDependencies.length > 0 ? (
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {registryDependencies.map((dep) => (
                  <span
                    key={dep}
                    className="rounded-md border border-border/80 bg-muted/60 px-2 py-0.5 font-mono text-foreground/80 text-xs">
                    {dep}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-muted/30 px-3 py-1.5 font-mono text-xs">
                <span className="select-all truncate text-muted-foreground">{registryCommand}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyText(registryCommand, "registry")}
                  className="size-6 shrink-0 text-muted-foreground hover:text-foreground"
                  title="Copy registry install command">
                  {copiedRegistry ? (
                    <Check className="size-3.5 text-success" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  <span className="sr-only">Copy registry install command</span>
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-xs">None (self-contained block)</p>
          )}
        </div>

        {/* Package Dependencies */}
        <div className="space-y-3 rounded-xl border border-border bg-card/60 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <h4 className="font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
              Package Dependencies
            </h4>
            <span className="font-mono text-[10px] text-muted-foreground/70">{packageManager}</span>
          </div>

          {dependencies.length > 0 ? (
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {dependencies.map((dep) => (
                  <span
                    key={dep}
                    className="rounded-md border border-border/80 bg-muted/60 px-2 py-0.5 font-mono text-foreground/80 text-xs">
                    {dep}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-muted/30 px-3 py-1.5 font-mono text-xs">
                <span className="select-all truncate text-muted-foreground">{packagesCommand}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyText(packagesCommand, "packages")}
                  className="size-6 shrink-0 text-muted-foreground hover:text-foreground"
                  title="Copy package install command">
                  {copiedPackages ? (
                    <Check className="size-3.5 text-success" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  <span className="sr-only">Copy package install command</span>
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-xs">None (no external packages)</p>
          )}
        </div>
      </div>
    </div>
  );
}
