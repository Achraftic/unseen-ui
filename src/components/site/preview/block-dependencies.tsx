"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CliCommand } from "./cli-command";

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
  // Clean deduplicated list of external npm dependencies
  const uniqueDeps = React.useMemo(() => {
    return Array.from(new Set(dependencies));
  }, [dependencies]);

  if (uniqueDeps.length === 0 && registryDependencies.length === 0) {
    return null;
  }

  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="font-medium text-foreground text-base tracking-tight">
        Dependencies
      </h3>

      {uniqueDeps.length > 0 ? (
        <div className="flex flex-wrap items-center gap-3">
          <CliCommand packages={uniqueDeps} />

          <div className="flex flex-wrap items-center gap-1.5">
            {uniqueDeps.map((dep) => (
              <span
                key={dep}
                className="rounded-md border border-border/80 bg-muted/50 px-2 py-0.5 font-mono text-muted-foreground text-xs">
                {dep}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-muted-foreground text-xs">No external package dependencies required.</p>
      )}
    </div>
  );
}

export default BlockDependencies;

