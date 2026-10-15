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
      <h3 className="font-medium text-base text-foreground tracking-tight">Dependencies</h3>
      {uniqueDeps.length > 0 ? (
        <CliCommand
          packages={uniqueDeps}
          classNameCmdText="max-w-full sm:max-w-full md:max-w-full"
        />
      ) : (
        <p className="text-muted-foreground text-xs">No external package dependencies required.</p>
      )}
    </div>
  );
}

export default BlockDependencies;
