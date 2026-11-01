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

  if (uniqueDeps.length <= 0) {
    return null;
  }

  return (
    <div className={cn("space-y-3 border", className)}>
      <h3 className="text-foreground text-base font-medium tracking-tight">Dependencies</h3>
      <CliCommand packages={uniqueDeps} className="max-md:w-full" />
    </div>
  );
}

export default BlockDependencies;
