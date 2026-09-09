"use client";

import { getBlockComponent } from "@/lib/block-components";

export function PreviewClientWrapper({ name }: { name: string }) {
  const Component = getBlockComponent(name);

  if (!Component) {
    return (
      <div className="text-center font-mono text-xs text-muted-foreground">
        Component "{name}" could not be loaded.
      </div>
    );
  }

  return <Component />;
}
